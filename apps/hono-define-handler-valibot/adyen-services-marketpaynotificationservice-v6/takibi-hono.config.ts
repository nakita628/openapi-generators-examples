import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Classic Platforms - Notifications 6, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/MarketPayNotificationService-v6.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/MarketPayNotificationService-v6.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
