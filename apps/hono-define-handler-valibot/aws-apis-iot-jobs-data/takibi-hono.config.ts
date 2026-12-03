import { defineConfig } from 'takibi-hono/config'

// AWS IoT Jobs Data Plane 2017-09-29, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iot-jobs-data/2017-09-29/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iot-jobs-data/2017-09-29/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
