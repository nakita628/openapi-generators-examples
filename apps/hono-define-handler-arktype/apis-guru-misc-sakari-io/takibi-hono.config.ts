import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Sakari 1.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sakari.io/1.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sakari.io/1.0.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
