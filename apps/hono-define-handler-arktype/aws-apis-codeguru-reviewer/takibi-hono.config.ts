import { defineConfig } from 'takibi-hono/config'

// Amazon CodeGuru Reviewer 2019-09-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codeguru-reviewer/2019-09-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codeguru-reviewer/2019-09-19/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
