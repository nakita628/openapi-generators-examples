import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Macie 2 2020-01-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/macie2/2020-01-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/macie2/2020-01-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
