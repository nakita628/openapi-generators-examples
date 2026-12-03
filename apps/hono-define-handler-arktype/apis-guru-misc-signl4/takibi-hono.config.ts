import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // SIGNL4 API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
