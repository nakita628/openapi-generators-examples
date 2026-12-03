import { defineConfig } from 'takibi-hono/config'

// AWS CodeStar 2017-04-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codestar/2017-04-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codestar/2017-04-19/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
