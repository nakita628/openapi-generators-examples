import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Remote Settings PROD 1.22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
