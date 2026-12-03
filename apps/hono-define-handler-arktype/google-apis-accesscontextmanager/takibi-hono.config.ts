import { defineConfig } from 'takibi-hono/config'

// Access Context Manager API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/accesscontextmanager/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/accesscontextmanager/v1beta/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
