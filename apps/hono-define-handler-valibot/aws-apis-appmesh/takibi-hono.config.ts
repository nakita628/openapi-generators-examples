import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS App Mesh 2019-01-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/appmesh/2019-01-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/appmesh/2019-01-25/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
