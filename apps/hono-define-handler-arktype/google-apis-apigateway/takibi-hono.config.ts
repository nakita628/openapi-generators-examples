import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // API Gateway API v1alpha2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/apigateway/v1alpha2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/apigateway/v1alpha2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
