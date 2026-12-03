import { defineConfig } from 'takibi-hono/config'

// Employees' Provident Fund Organization 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/epfindia/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/epfindia/3.0.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
