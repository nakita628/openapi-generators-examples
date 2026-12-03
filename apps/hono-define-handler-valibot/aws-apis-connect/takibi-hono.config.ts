import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Connect Service 2017-08-08, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/connect/2017-08-08/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/connect/2017-08-08/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
