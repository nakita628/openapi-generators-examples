import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Nordigen Account Information Services API 2.0 (v2), official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nordigen.com/2.0 (v2)/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nordigen.com/2.0 (v2)/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
