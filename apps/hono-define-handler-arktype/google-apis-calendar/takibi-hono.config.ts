import { defineConfig } from 'takibi-hono/config'

// Calendar API v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/calendar/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/calendar/v3/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
