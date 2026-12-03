import { defineConfig } from 'takibi-hono/config'

// AWS Elemental MediaPackage VOD 2018-11-07, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mediapackage-vod/2018-11-07/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediapackage-vod/2018-11-07/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
