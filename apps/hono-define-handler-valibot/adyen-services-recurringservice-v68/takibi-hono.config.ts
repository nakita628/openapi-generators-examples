import { defineConfig } from 'takibi-hono/config'

// Adyen Recurring API 68, official OpenAPI spec:
// https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/RecurringService-v68.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/RecurringService-v68.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
