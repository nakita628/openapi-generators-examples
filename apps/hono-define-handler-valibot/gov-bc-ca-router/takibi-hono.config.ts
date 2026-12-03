import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // BC Route Planner REST API 2.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
