import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Signer 2017-08-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
