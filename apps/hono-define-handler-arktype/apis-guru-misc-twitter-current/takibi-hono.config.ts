import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Twitter API v2 2.61, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/twitter.com/current/2.61/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/twitter.com/current/2.61/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
