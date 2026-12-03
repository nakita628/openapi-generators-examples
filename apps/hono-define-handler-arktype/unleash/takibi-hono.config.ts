import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Unleash API 8.3.1, official OpenAPI spec:
  // https://app.getunleash.io/demo/docs/openapi.json
  input: 'https://app.getunleash.io/demo/docs/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
