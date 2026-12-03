import { defineConfig } from 'takibi-hono/config'

// The Punjab State Board of Technical Education & Industrial Training 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/punjabteched/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/punjabteched/3.0.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
