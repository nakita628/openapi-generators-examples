import { defineConfig } from 'takibi-hono/config'

// Search Ads 360 Reporting API v0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/searchads360/v0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/searchads360/v0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
