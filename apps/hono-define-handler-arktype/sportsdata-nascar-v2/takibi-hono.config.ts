import { defineConfig } from 'takibi-hono/config'

// NASCAR v2 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sportsdata.io/nascar-v2/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sportsdata.io/nascar-v2/1.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
