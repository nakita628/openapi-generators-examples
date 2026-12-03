import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Elemental MediaPackage 2017-10-12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediapackage/2017-10-12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediapackage/2017-10-12/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
