import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // KYC API Documentation 2021.12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/brex.io/2021.12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/brex.io/2021.12/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
