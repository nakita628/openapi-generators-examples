import { defineConfig } from 'takibi-hono/config'

// Amazon Augmented AI Runtime 2019-11-07, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-a2i-runtime/2019-11-07/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-a2i-runtime/2019-11-07/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
