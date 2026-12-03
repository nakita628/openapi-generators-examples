import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Deployment Manager V2 API v2beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/deploymentmanager/v2beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/deploymentmanager/v2beta/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
