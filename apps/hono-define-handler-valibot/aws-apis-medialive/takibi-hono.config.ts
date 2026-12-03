import { defineConfig } from 'takibi-hono/config'

// AWS Elemental MediaLive 2017-10-14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/medialive/2017-10-14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/medialive/2017-10-14/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
