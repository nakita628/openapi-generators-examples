import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Rudder API 16, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
