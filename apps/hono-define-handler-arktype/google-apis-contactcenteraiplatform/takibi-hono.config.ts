import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Contact Center AI Platform API v1alpha1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/contactcenteraiplatform/v1alpha1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/contactcenteraiplatform/v1alpha1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
