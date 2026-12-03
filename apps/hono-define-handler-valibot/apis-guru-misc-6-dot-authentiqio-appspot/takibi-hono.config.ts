import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Authentiq API 6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/6-dot-authentiqio.appspot.com/6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/6-dot-authentiqio.appspot.com/6/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
