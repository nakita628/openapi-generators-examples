import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Video Intelligence API v1p3beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
