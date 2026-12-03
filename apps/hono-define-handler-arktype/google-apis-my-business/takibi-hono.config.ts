import { defineConfig } from 'takibi-hono/config'

// Google My Business API v4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/my-business/v4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/my-business/v4/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
