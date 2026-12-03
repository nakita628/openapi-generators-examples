import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Betfair: Exchange Streaming API 1.0.1423, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/betfair.com/1.0.1423/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/betfair.com/1.0.1423/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
