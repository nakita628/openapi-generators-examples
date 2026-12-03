import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Nookipedia 1.5.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
