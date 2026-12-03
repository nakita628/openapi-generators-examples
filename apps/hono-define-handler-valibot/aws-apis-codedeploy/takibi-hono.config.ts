import { defineConfig } from 'takibi-hono/config'

// AWS CodeDeploy 2014-10-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codedeploy/2014-10-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codedeploy/2014-10-06/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
