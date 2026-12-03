import { defineConfig } from 'takibi-hono/config'

// AWS App Runner 2020-05-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/apprunner/2020-05-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/apprunner/2020-05-15/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
