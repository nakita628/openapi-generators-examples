import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Macie 2017-12-19, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
