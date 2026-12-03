import { defineConfig } from 'takibi-hono/config'

// Open Targets Platform REST API 19.02.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/opentargets.io/19.02.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/opentargets.io/19.02.1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
