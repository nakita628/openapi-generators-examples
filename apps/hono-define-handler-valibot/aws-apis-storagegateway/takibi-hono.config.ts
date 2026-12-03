import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Storage Gateway 2013-06-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/storagegateway/2013-06-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/storagegateway/2013-06-30/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
