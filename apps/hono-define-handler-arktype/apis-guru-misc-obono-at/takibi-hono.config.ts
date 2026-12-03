import { defineConfig } from 'takibi-hono/config'

// obono RKSV API 1.4.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/obono.at/1.4.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/obono.at/1.4.0.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
