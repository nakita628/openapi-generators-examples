import { defineConfig } from 'takibi-hono/config'

// Amazon SageMaker Feature Store Runtime 2020-07-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-featurestore-runtime/2020-07-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-featurestore-runtime/2020-07-01/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
