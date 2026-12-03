import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Network Manager 2019-07-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
