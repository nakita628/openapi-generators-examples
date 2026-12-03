import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Rumble API (deprecated) 2.15.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/rumble.run/2.15.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/rumble.run/2.15.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
