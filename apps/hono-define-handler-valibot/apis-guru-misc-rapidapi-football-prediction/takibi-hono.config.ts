import { defineConfig } from 'takibi-hono/config'

// Football Prediction API 2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/rapidapi.com/football-prediction/2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/rapidapi.com/football-prediction/2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
