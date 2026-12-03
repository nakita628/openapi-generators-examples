import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Soccer v3 Stats 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/soccer-v3-stats/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/soccer-v3-stats/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
