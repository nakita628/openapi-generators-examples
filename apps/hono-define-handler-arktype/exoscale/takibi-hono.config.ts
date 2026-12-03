import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Exoscale API 2.0.0, official OpenAPI spec:
  // https://openapi-v2.exoscale.com/source.json
  input: 'https://openapi-v2.exoscale.com/source.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
