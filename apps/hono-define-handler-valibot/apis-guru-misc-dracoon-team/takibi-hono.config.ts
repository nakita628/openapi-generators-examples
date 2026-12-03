import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // DRACOON API 4.42.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/dracoon.team/4.42.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/dracoon.team/4.42.2/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
