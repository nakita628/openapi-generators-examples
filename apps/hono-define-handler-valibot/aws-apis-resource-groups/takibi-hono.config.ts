import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Resource Groups 2017-11-27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
