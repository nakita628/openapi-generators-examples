import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ZEIT API v2019-01-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/zeit.co/v2019-01-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/zeit.co/v2019-01-07/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
