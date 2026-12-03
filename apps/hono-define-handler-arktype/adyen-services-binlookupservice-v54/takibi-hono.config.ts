import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Adyen BinLookup API 54, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/BinLookupService-v54.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/BinLookupService-v54.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
