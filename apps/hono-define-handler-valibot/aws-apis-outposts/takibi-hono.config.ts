import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Outposts 2019-12-03, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/outposts/2019-12-03/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/outposts/2019-12-03/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
