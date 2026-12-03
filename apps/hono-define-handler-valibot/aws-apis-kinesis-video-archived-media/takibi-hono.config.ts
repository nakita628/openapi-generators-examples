import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Kinesis Video Streams Archived Media 2017-09-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-archived-media/2017-09-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-archived-media/2017-09-30/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
