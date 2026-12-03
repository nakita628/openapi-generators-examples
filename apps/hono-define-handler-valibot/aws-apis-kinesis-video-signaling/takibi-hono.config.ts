import { defineConfig } from 'takibi-hono/config'

// Amazon Kinesis Video Signaling Channels 2019-12-04, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-signaling/2019-12-04/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-signaling/2019-12-04/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
