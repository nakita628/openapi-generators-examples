import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Kinesis Video Signaling Channels 2019-12-04, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-signaling/2019-12-04/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-signaling/2019-12-04/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
