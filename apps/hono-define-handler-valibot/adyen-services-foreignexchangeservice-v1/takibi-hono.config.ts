import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Foreign Exchange API 1, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/338426462e95b719302f26a1a354cab9a884c0f7/json/ForeignExchangeService-v1.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/ForeignExchangeService-v1.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
