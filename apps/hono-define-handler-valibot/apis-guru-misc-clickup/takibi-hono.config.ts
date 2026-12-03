import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // clickup20 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/clickup.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/clickup.com/1.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
