import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";
import importX from "eslint-plugin-import-x";
import prettierPlugin from "eslint-plugin-prettier";
import tseslint from "typescript-eslint";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { "import-x": importX, prettier: prettierPlugin },
    rules: {
      "prettier/prettier": "error",
      "import-x/order": "error",
      // eslint-config-next enables this via eslint-plugin-import, which doesn't
      // support ESLint 10.
      "import/no-anonymous-default-export": "off",
      "import-x/no-anonymous-default-export": "warn",
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        { allowNumber: true, allowBoolean: true },
      ],
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-confusing-void-expression": [
        "error",
        { ignoreArrowShorthand: true },
      ],
    },
  },
  {
    files: ["**/*.mjs"],
    ...tseslint.configs.disableTypeChecked,
  },
  // Must come after other configs to disable conflicting stylistic rules.
  prettierConfig,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Build-time generated files.
    "src/lib/inat/schema.d.ts",
    "src/lib/inat/schema-v2.d.ts",
  ]),
]);

export default eslintConfig;
