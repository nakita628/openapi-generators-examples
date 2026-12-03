import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Loket.nl API V2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
