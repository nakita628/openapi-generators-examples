import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Payment Method Tokens 3.4, official OpenAPI spec:
  // https://github.com/paypal/paypal-rest-api-specifications/blob/90e8041ffe02d80c452d2b476bedd59a8d219bdc/openapi/vault_payment_tokens_v3.json
  input: 'https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/vault_payment_tokens_v3.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
