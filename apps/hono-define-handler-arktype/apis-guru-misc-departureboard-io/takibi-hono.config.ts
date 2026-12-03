import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // departureboard.io API 2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/departureboard.io/2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/departureboard.io/2.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
