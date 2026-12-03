import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Proximity Beacon API v1beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/proximitybeacon/v1beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/proximitybeacon/v1beta1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
