import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Doc Converter 0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/presalytics.io/converter/0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/presalytics.io/converter/0.1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
