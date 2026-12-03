import { defineConfig } from 'takibi-hono/config'

// Nookipedia 1.5.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
