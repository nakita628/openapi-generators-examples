import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Mobile Analytics 2014-06-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mobileanalytics/2014-06-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mobileanalytics/2014-06-05/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
