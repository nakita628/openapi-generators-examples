import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Personalize Runtime 2018-05-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/personalize-runtime/2018-05-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/personalize-runtime/2018-05-22/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
