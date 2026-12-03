import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AmazonApiGatewayV2 2018-11-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/apigatewayv2/2018-11-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/apigatewayv2/2018-11-29/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
