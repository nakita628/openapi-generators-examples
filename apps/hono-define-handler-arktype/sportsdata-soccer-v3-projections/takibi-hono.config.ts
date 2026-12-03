import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Soccer v3 Projections 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/soccer-v3-projections/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/soccer-v3-projections/1.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
