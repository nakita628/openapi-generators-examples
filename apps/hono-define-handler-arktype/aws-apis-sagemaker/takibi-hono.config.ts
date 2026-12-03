import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon SageMaker Service 2017-07-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sagemaker/2017-07-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker/2017-07-24/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
