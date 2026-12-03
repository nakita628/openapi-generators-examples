import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Device Farm 2015-06-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/devicefarm/2015-06-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/devicefarm/2015-06-23/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
