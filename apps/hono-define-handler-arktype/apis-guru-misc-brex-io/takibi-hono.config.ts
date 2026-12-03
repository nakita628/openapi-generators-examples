import { defineConfig } from 'takibi-hono/config'

// KYC API Documentation 2021.12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/brex.io/2021.12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/brex.io/2021.12/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
