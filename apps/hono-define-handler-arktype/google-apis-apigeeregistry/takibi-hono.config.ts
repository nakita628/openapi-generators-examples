import { defineConfig } from 'takibi-hono/config'

// Apigee Registry API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/apigeeregistry/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/apigeeregistry/v1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
