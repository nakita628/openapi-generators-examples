import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Shakespeare API 1.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fungenerators.com/shakespeare/1.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fungenerators.com/shakespeare/1.5/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
