import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Bets API 2.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/whapi.com/bets/2.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/whapi.com/bets/2.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
