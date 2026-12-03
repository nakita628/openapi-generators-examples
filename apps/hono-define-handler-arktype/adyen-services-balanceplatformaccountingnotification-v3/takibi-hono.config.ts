import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Accounting notifications 3, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/BalancePlatformAccountingNotification-v3.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/BalancePlatformAccountingNotification-v3.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
