import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Elemental MediaPackage VOD 2018-11-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediapackage-vod/2018-11-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediapackage-vod/2018-11-07/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
