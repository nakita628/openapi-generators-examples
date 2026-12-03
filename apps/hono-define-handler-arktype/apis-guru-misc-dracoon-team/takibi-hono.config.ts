import { defineConfig } from 'takibi-hono/config'

// DRACOON API 4.42.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/dracoon.team/4.42.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/dracoon.team/4.42.2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
