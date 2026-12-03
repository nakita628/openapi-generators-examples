import { defineConfig } from 'takibi-hono/config'

// Trading API 2.0.1, official OpenAPI spec:
// https://docs.alpaca.markets/openapi/trading-api.json
export default defineConfig({ input: 'https://docs.alpaca.markets/openapi/trading-api.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
