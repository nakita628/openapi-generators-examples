import { defineConfig } from 'takibi-hono/config'

// Twelve Data API 0.0.1, official OpenAPI spec:
// https://api.twelvedata.com/doc/swagger/openapi.json
export default defineConfig({ input: 'https://api.twelvedata.com/doc/swagger/openapi.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
