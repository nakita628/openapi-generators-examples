import { defineConfig } from 'takibi-hono/config'

// NBA v3 Projections 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sportsdata.io/nba-v3-projections/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sportsdata.io/nba-v3-projections/1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
