import { defineConfig } from 'takibi-hono/config'

// YouTube Data API v3 v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/youtube/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/youtube/v3/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
