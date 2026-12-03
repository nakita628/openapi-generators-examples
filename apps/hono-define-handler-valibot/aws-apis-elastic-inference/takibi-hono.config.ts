import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Elastic Inference 2017-07-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/elastic-inference/2017-07-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/elastic-inference/2017-07-25/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
