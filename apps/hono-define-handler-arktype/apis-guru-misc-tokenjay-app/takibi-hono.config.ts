import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // TokenJay API services 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/tokenjay.app/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/tokenjay.app/1.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
