import { defineConfig } from 'takibi-hono/config'

// Area120 Tables API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/area120tables/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/area120tables/v1alpha1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
