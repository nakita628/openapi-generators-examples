import { defineConfig } from 'takibi-hono/config'

// Open States API v3 2021.11.12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openstates.org/2021.11.12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openstates.org/2021.11.12/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
