import { defineConfig } from 'takibi-hono/config'

// Cloud Life Sciences API v2beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/lifesciences/v2beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/lifesciences/v2beta/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
