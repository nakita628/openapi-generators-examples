import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Webhooks Management 1.11, official OpenAPI spec:
  // https://github.com/paypal/paypal-rest-api-specifications/blob/90e8041ffe02d80c452d2b476bedd59a8d219bdc/openapi/notifications_webhooks_v1.json
  input: 'https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/notifications_webhooks_v1.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
