import { defineConfig } from 'takibi-hono/config'

// Replicate HTTP API 1.0.0-a1, official OpenAPI spec:
// https://api.replicate.com/openapi.json
export default defineConfig({ input: 'https://api.replicate.com/openapi.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
