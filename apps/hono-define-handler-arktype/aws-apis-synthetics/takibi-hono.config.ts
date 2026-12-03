import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Synthetics 2017-10-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/synthetics/2017-10-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/synthetics/2017-10-11/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
