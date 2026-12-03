import { defineConfig } from 'takibi-hono/config'

// Amazon Elastic Inference 2017-07-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/elastic-inference/2017-07-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/elastic-inference/2017-07-25/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
