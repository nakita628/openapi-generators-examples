import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // DaniWeb Connect API 4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/daniweb.com/4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/daniweb.com/4/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
