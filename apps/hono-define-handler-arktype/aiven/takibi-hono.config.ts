import { defineConfig } from 'takibi-hono/config'

// Aiven API Documentation v1, official OpenAPI spec:
// https://api.aiven.io/doc/openapi.json
export default defineConfig({ input: 'https://api.aiven.io/doc/openapi.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
