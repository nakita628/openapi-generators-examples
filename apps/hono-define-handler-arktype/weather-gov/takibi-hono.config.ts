import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // weather.gov API 3.12.2, official OpenAPI spec:
  // https://api.weather.gov/openapi.json
  input: 'https://api.weather.gov/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
