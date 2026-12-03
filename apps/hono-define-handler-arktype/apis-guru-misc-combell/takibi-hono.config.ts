import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Public Api v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/combell.com/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/combell.com/v2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
