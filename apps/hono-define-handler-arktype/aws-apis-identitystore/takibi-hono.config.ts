import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS SSO Identity Store 2020-06-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/identitystore/2020-06-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/identitystore/2020-06-15/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
