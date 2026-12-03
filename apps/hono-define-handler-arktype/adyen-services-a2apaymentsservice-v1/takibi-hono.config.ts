import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Account-to-Account (A2A) payments API 1, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/A2APaymentsService-v1.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/A2APaymentsService-v1.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
