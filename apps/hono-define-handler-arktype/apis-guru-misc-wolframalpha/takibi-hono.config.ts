import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Wolfram v0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/wolframalpha.com/v0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/wolframalpha.com/v0.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
