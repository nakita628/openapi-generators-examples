import { defineConfig } from 'takibi-hono/config'

// FinSpace User Environment Management service 2021-03-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/finspace/2021-03-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/finspace/2021-03-12/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
