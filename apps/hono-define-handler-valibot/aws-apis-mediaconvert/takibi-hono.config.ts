import { defineConfig } from 'takibi-hono/config'

// AWS Elemental MediaConvert 2017-08-29, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mediaconvert/2017-08-29/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediaconvert/2017-08-29/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
