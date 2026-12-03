import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // PAYONE Link API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/pay1.de/link/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/pay1.de/link/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
