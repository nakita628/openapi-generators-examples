import { defineConfig } from 'takibi-hono/config'

// OpenAPI definition v0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
