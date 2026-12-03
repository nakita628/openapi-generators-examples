import { defineConfig } from 'takibi-hono/config'

// Lichess.org API reference 2.0.183, official OpenAPI spec:
// https://lichess.org/api/openapi.yaml
export default defineConfig({ input: 'https://lichess.org/api/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
