import { defineConfig } from 'takibi-hono/config'

// Amazon Sagemaker Edge Manager 2020-09-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-edge/2020-09-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-edge/2020-09-23/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
