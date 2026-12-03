import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Transfer Family 2018-11-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
