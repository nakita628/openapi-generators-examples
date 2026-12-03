import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Cost and Usage Report Service 2017-01-06, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cur/2017-01-06/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cur/2017-01-06/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
