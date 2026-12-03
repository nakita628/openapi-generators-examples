import { defineConfig } from 'takibi-hono/config'

// AWS IoT Events 2018-07-27, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotevents/2018-07-27/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotevents/2018-07-27/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
