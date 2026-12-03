import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Price List Service 2017-10-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/pricing/2017-10-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/pricing/2017-10-15/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
