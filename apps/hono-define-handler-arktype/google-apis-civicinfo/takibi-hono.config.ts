import { defineConfig } from 'takibi-hono/config'

// Google Civic Information API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/civicinfo/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/civicinfo/v2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
