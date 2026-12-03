import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // eDistrict Andaman & Nicobar Islands, Andaman & Nicobar 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/edistrictandaman/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/edistrictandaman/3.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
