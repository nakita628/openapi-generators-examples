import { defineConfig } from 'takibi-hono/config'

// Google Cloud Support API v2beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/cloudsupport/v2beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudsupport/v2beta/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
