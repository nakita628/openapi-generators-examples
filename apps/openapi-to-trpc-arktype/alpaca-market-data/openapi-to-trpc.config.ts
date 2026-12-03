import { defineConfig } from 'openapi-to-trpc'

// Market Data API 1.1, official OpenAPI spec:
// https://docs.alpaca.markets/openapi/market-data-api.json
export default defineConfig({ input: 'https://docs.alpaca.markets/openapi/market-data-api.json', schema: 'arktype' })
