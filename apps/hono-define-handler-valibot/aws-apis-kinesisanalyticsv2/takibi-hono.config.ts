import { defineConfig } from 'takibi-hono/config'

// Amazon Kinesis Analytics 2018-05-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalyticsv2/2018-05-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalyticsv2/2018-05-23/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
