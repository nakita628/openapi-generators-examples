import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS CodeStar connections 2019-12-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/codestar-connections/2019-12-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/codestar-connections/2019-12-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
