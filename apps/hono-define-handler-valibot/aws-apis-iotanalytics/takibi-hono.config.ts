import { defineConfig } from 'takibi-hono/config'

// AWS IoT Analytics 2017-11-27, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotanalytics/2017-11-27/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotanalytics/2017-11-27/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
