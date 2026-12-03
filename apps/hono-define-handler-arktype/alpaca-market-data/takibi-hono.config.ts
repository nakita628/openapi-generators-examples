import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Market Data API 1.1, official OpenAPI spec:
  // https://docs.alpaca.markets/openapi/market-data-api.json
  input: 'https://docs.alpaca.markets/openapi/market-data-api.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
