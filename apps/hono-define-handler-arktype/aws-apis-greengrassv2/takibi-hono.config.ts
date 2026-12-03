import { defineConfig } from 'takibi-hono/config'

// AWS IoT Greengrass V2 2020-11-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/greengrassv2/2020-11-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/greengrassv2/2020-11-30/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
