import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Managed Blockchain 2018-09-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/managedblockchain/2018-09-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/managedblockchain/2018-09-24/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
