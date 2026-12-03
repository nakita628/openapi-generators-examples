import { defineConfig } from 'takibi-hono/config'

// AWS Single Sign-On Admin 2020-07-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sso-admin/2020-07-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sso-admin/2020-07-20/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
