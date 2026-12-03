import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS IoT Greengrass V2 2020-11-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/greengrassv2/2020-11-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/greengrassv2/2020-11-30/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
