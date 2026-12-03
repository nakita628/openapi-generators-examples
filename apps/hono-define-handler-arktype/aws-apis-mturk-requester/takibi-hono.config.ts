import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Mechanical Turk 2017-01-17, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mturk-requester/2017-01-17/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mturk-requester/2017-01-17/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
