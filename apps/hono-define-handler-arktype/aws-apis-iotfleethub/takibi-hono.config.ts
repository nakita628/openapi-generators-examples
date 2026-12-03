import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS IoT Fleet Hub 2020-11-03, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotfleethub/2020-11-03/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotfleethub/2020-11-03/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
