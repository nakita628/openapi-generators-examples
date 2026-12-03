import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Football Prediction API 2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/rapidapi.com/football-prediction/2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/rapidapi.com/football-prediction/2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
