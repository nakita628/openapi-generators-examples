import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // PageSpeed Insights API v5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/pagespeedonline/v5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/pagespeedonline/v5/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
