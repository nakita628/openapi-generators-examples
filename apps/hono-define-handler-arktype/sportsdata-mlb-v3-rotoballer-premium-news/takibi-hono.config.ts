import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // MLB v3 RotoBaller Premium News 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/mlb-v3-rotoballer-premium-news/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/mlb-v3-rotoballer-premium-news/1.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
