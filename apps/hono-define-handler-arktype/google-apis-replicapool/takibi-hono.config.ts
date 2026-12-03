import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Replica Pool v1beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/replicapool/v1beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/replicapool/v1beta1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
