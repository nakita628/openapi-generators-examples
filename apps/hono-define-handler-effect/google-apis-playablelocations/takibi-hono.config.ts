import { defineConfig } from 'takibi-hono/config'

// Playable Locations API v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/playablelocations/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/playablelocations/v3/openapi.yaml', schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true } })
