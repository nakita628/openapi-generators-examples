import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Chime 2018-05-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/chime/2018-05-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/chime/2018-05-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
