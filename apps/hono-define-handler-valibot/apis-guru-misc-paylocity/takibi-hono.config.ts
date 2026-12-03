import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Paylocity API 2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
