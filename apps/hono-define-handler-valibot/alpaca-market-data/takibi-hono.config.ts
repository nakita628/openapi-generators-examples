import { defineConfig } from 'takibi-hono/config'

// Market Data API 1.1, official OpenAPI spec:
// https://docs.alpaca.markets/openapi/market-data-api.json
export default defineConfig({ input: 'https://docs.alpaca.markets/openapi/market-data-api.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
