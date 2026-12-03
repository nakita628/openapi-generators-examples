import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Lookout for Vision 2020-11-20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/lookoutvision/2020-11-20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/lookoutvision/2020-11-20/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
