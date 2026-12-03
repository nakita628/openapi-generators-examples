import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Twelve Data API 0.0.1, official OpenAPI spec:
  // https://api.twelvedata.com/doc/swagger/openapi.json
  input: 'https://api.twelvedata.com/doc/swagger/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
