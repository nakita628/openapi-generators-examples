import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Lookout for Equipment 2020-12-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/lookoutequipment/2020-12-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/lookoutequipment/2020-12-15/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
