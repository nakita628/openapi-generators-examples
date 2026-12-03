import { defineConfig } from 'takibi-hono/config'

// Amazon Kinesis Analytics 2015-08-14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalytics/2015-08-14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalytics/2015-08-14/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
