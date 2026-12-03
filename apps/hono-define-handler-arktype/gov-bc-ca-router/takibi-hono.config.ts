import { defineConfig } from 'takibi-hono/config'

// BC Route Planner REST API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
