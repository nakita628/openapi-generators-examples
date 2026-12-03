import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Invoices 2.6, official OpenAPI spec:
  // https://github.com/paypal/paypal-rest-api-specifications/blob/90e8041ffe02d80c452d2b476bedd59a8d219bdc/openapi/invoicing_v2.json
  input: 'https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/invoicing_v2.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
