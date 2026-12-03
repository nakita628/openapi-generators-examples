import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Forecast Query Service 2018-06-26, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/forecastquery/2018-06-26/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/forecastquery/2018-06-26/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
