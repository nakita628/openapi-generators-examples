import { defineConfig } from 'takibi-hono/config'

// Massive API 1.0.0, official OpenAPI spec:
// https://api.polygon.io/openapi
export default defineConfig({ input: 'https://api.polygon.io/openapi', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
