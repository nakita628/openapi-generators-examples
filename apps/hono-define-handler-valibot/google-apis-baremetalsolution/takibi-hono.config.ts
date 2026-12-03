import { defineConfig } from 'takibi-hono/config'

// Bare Metal Solution API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/baremetalsolution/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/baremetalsolution/v2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
