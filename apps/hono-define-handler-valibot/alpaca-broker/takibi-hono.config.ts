import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Broker API 1.1.1, official OpenAPI spec:
  // https://docs.alpaca.markets/openapi/broker-api.json
  input: 'https://docs.alpaca.markets/openapi/broker-api.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
