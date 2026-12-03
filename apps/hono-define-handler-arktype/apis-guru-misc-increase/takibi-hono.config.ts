import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Increase API 0.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/increase.com/0.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/increase.com/0.0.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
