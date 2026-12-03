import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // NHL v3 Play-by-Play 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/nhl-v3-play-by-play/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/nhl-v3-play-by-play/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
