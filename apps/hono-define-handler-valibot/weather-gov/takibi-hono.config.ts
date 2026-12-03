import { defineConfig } from 'takibi-hono/config'

// weather.gov API 3.12.2, official OpenAPI spec:
// https://api.weather.gov/openapi.json
export default defineConfig({ input: 'https://api.weather.gov/openapi.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
