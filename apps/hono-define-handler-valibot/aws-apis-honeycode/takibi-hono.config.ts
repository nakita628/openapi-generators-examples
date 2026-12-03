import { defineConfig } from 'takibi-hono/config'

// Amazon Honeycode 2020-03-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/honeycode/2020-03-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/honeycode/2020-03-01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
