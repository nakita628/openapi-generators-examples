import { defineConfig } from 'takibi-hono/config'

// Rat Genome Database REST API 1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mcw.edu/1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mcw.edu/1.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
