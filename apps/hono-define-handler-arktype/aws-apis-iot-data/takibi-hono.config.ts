import { defineConfig } from 'takibi-hono/config'

// AWS IoT Data Plane 2015-05-28, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iot-data/2015-05-28/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iot-data/2015-05-28/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
