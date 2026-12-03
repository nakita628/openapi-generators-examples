import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS IoT Things Graph 2018-09-06, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotthingsgraph/2018-09-06/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotthingsgraph/2018-09-06/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
