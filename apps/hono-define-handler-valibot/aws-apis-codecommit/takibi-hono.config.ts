import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS CodeCommit 2015-04-13, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/codecommit/2015-04-13/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/codecommit/2015-04-13/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
