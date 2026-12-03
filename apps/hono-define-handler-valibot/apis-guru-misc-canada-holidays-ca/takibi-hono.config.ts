import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Canada Holidays API 1.8.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/canada-holidays.ca/1.8.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/canada-holidays.ca/1.8.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
