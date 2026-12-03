import { defineConfig } from 'takibi-hono/config'

// Twitter API v2 2.61, official OpenAPI spec:
// https://api.apis.guru/v2/specs/twitter.com/current/2.61/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/twitter.com/current/2.61/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
