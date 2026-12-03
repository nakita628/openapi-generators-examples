import { defineConfig } from 'takibi-hono/config'

// Amazon SageMaker Runtime 2017-05-13, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
