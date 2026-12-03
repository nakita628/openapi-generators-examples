import { defineConfig } from 'takibi-hono/config'

// AWSKendraFrontendService 2019-02-03, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/kendra/2019-02-03/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/kendra/2019-02-03/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
