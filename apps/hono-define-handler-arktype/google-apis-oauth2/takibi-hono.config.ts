import { defineConfig } from 'takibi-hono/config'

// Google OAuth2 API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/oauth2/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/oauth2/v2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
