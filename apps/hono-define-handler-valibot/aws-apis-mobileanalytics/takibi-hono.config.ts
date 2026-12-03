import { defineConfig } from 'takibi-hono/config'

// Amazon Mobile Analytics 2014-06-05, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mobileanalytics/2014-06-05/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mobileanalytics/2014-06-05/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
