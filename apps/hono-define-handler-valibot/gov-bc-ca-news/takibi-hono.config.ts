import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // BC Gov News API Service 1.0 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/news/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/news/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
