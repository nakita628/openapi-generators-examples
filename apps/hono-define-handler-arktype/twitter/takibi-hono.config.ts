import { defineConfig } from 'takibi-hono/config'

// X API v2 2.175, official OpenAPI spec:
// https://api.twitter.com/2/openapi.json
export default defineConfig({ input: 'https://api.twitter.com/2/openapi.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
