import { defineConfig } from 'openapi-to-trpc'

// Discovery API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ticketmaster.com/discovery/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ticketmaster.com/discovery/v2/openapi.yaml', schema: 'arktype' })
