import { defineConfig } from 'takibi-hono/config'

// Discovery API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ticketmaster.com/discovery/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ticketmaster.com/discovery/v2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
