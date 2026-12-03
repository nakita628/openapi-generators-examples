import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Single Sign-On Admin 2020-07-20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sso-admin/2020-07-20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sso-admin/2020-07-20/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
