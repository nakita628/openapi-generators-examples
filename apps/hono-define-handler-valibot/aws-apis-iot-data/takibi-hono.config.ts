import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS IoT Data Plane 2015-05-28, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iot-data/2015-05-28/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iot-data/2015-05-28/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
