import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // REST API Version 2 2.9.235, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/circuitsandbox.net/2.9.235/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/circuitsandbox.net/2.9.235/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
