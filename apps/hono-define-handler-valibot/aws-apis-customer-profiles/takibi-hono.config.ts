import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Connect Customer Profiles 2020-08-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/customer-profiles/2020-08-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/customer-profiles/2020-08-15/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
