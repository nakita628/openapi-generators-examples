import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS IoT Analytics 2017-11-27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotanalytics/2017-11-27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotanalytics/2017-11-27/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
