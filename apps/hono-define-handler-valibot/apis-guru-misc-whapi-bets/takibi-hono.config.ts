import { defineConfig } from 'takibi-hono/config'

// Bets API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/whapi.com/bets/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/whapi.com/bets/2.0.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
