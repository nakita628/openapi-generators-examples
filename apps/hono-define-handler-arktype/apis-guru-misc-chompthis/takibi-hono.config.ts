import { defineConfig } from 'takibi-hono/config'

// Chomp Food Database API Documentation 1.0.0-oas3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/chompthis.com/1.0.0-oas3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/chompthis.com/1.0.0-oas3/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
