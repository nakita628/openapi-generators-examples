import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS CloudHSM V2 2017-04-28, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cloudhsmv2/2017-04-28/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloudhsmv2/2017-04-28/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
