import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Cloud9 2017-09-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cloud9/2017-09-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloud9/2017-09-23/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
