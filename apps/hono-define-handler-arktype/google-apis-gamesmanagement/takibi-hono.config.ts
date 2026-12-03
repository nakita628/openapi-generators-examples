import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Google Play Game Management v1management, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
