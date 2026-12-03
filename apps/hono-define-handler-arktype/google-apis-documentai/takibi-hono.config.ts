import { defineConfig } from 'takibi-hono/config'

// Cloud Document AI API v1beta3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/documentai/v1beta3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/documentai/v1beta3/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
