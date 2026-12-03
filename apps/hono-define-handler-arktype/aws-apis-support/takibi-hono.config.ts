import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Support 2013-04-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/support/2013-04-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/support/2013-04-15/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
