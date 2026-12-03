import { defineConfig } from 'takibi-hono/config'

// Amazon Pinpoint Email Service 2018-07-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/pinpoint-email/2018-07-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/pinpoint-email/2018-07-26/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
