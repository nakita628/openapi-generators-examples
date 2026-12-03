import { defineConfig } from 'takibi-hono/config'

// Amazon DynamoDB Streams 2012-08-10, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/streams.dynamodb/2012-08-10/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/streams.dynamodb/2012-08-10/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
