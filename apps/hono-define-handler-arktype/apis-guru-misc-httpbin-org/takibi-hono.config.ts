import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // httpbin.org 0.9.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
