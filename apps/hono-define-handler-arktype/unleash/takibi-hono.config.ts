import { defineConfig } from 'takibi-hono/config'

// Unleash API 8.3.1, official OpenAPI spec:
// https://app.getunleash.io/demo/docs/openapi.json
export default defineConfig({ input: 'https://app.getunleash.io/demo/docs/openapi.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
