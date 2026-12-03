import { defineConfig } from 'takibi-hono/config'

// CS:GO v3 Scores 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sportsdata.io/csgo-v3-scores/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sportsdata.io/csgo-v3-scores/1.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
