import { defineConfig } from 'takibi-hono/config'

// AWS IoT Core Device Advisor 2020-09-18, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotdeviceadvisor/2020-09-18/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotdeviceadvisor/2020-09-18/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
