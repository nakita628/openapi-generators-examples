import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Greengrass 2017-06-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/greengrass/2017-06-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/greengrass/2017-06-07/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
