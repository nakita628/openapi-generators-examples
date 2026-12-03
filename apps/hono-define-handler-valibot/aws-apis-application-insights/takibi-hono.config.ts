import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon CloudWatch Application Insights 2018-11-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/application-insights/2018-11-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/application-insights/2018-11-25/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
