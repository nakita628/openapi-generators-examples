import { defineConfig } from 'takibi-hono/config'

// PandaScore REST API for All Videogames 2.23.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/pandascore.co/2.23.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/pandascore.co/2.23.1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
