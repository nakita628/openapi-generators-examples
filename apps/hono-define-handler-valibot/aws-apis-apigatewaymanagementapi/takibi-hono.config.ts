import { defineConfig } from 'takibi-hono/config'

// AmazonApiGatewayManagementApi 2018-11-29, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/apigatewaymanagementapi/2018-11-29/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/apigatewaymanagementapi/2018-11-29/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
