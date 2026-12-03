import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Open Targets Platform REST API 19.02.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/opentargets.io/19.02.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/opentargets.io/19.02.1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
