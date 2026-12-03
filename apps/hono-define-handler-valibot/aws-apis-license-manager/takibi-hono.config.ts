import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS License Manager 2018-08-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/license-manager/2018-08-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/license-manager/2018-08-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
