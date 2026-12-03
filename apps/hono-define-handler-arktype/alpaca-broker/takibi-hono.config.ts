import { defineConfig } from 'takibi-hono/config'

// Broker API 1.1.1, official OpenAPI spec:
// https://docs.alpaca.markets/openapi/broker-api.json
export default defineConfig({ input: 'https://docs.alpaca.markets/openapi/broker-api.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
