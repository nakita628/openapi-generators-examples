import { defineConfig } from 'takibi-hono/config'

// AWS Single Sign-On 2019-06-10, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sso/2019-06-10/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sso/2019-06-10/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
