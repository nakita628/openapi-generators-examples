import { defineConfig } from 'takibi-hono/config'

// AWS SSO OIDC 2019-06-10, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sso-oidc/2019-06-10/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sso-oidc/2019-06-10/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
