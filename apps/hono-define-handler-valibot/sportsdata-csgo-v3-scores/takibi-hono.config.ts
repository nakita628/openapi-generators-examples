import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CS:GO v3 Scores 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/csgo-v3-scores/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/csgo-v3-scores/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
