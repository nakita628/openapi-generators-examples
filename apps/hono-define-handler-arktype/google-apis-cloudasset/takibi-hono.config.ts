import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Asset API v1p7beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/cloudasset/v1p7beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudasset/v1p7beta1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
