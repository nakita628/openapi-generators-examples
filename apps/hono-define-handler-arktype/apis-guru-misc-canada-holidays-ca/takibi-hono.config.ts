import { defineConfig } from 'takibi-hono/config'

// Canada Holidays API 1.8.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/canada-holidays.ca/1.8.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/canada-holidays.ca/1.8.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
