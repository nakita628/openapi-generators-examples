import { defineConfig } from 'takibi-hono/config'

// HHS Media Services API 2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/hhs.gov/2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/hhs.gov/2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
