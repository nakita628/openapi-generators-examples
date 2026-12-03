import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Shell API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/cloudshell/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudshell/v1/openapi.yaml',
  schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true },
})
