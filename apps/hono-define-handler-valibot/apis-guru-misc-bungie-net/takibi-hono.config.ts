import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Bungie.Net API 2.18.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/bungie.net/2.18.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/bungie.net/2.18.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
