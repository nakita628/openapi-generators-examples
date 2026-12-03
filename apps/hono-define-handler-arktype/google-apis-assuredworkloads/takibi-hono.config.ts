import { defineConfig } from 'takibi-hono/config'

// Assured Workloads API v1beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/assuredworkloads/v1beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/assuredworkloads/v1beta1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
