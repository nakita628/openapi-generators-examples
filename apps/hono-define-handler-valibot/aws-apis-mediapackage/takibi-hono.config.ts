import { defineConfig } from 'takibi-hono/config'

// AWS Elemental MediaPackage 2017-10-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mediapackage/2017-10-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediapackage/2017-10-12/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
