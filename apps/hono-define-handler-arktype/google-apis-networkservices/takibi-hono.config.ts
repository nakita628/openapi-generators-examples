import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Network Services API v1beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/networkservices/v1beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/networkservices/v1beta1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
