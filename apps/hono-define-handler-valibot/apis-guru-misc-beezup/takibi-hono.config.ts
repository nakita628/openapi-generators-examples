import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // BeezUP Merchant API 2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/beezup.com/2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/beezup.com/2.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
