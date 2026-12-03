import { defineConfig } from 'takibi-hono/config'

// AmazonApiGatewayV2 2018-11-29, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/apigatewayv2/2018-11-29/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/apigatewayv2/2018-11-29/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
