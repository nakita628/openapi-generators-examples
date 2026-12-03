import { defineConfig } from 'takibi-hono/config'

// AWS Signer 2017-08-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
