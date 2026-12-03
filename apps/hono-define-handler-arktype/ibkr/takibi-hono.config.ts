import { defineConfig } from 'takibi-hono/config'

// IB REST API 2.42.0, official OpenAPI spec:
// https://api.ibkr.com/gw/api/v3/api-docs
export default defineConfig({ input: 'https://api.ibkr.com/gw/api/v3/api-docs', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
