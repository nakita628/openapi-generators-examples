import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon SageMaker Runtime 2017-05-13, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
