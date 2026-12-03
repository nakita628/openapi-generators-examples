import { defineConfig } from 'takibi-hono/config'

// AWS Proton 2020-07-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/proton/2020-07-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/proton/2020-07-20/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
