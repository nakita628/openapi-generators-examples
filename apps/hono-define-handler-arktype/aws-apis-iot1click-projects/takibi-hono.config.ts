import { defineConfig } from 'takibi-hono/config'

// AWS IoT 1-Click Projects Service 2018-05-14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iot1click-projects/2018-05-14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iot1click-projects/2018-05-14/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
