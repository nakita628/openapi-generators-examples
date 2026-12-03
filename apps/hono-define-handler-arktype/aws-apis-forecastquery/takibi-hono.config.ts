import { defineConfig } from 'takibi-hono/config'

// Amazon Forecast Query Service 2018-06-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/forecastquery/2018-06-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/forecastquery/2018-06-26/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
