import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AmplifyBackend 2020-08-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/amplifybackend/2020-08-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/amplifybackend/2020-08-11/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
