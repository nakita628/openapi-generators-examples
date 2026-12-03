import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // LambdaTest Screenshots API Documentation 1.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/lambdatest.com/1.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/lambdatest.com/1.0.1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
