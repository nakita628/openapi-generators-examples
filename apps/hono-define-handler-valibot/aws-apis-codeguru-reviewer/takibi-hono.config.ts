import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon CodeGuru Reviewer 2019-09-19, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/codeguru-reviewer/2019-09-19/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/codeguru-reviewer/2019-09-19/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
