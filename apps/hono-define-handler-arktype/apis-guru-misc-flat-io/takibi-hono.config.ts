import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Flat API 2.13.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/flat.io/2.13.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/flat.io/2.13.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
