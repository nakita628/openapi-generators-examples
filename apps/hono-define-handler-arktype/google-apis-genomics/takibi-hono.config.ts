import { defineConfig } from 'takibi-hono/config'

// Genomics API v2alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
