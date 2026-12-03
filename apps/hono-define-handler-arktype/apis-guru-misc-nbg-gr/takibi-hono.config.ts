import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Account and Transaction API Specification - UK v3.1.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nbg.gr/v3.1.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nbg.gr/v3.1.5/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
