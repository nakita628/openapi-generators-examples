import { defineConfig } from 'takibi-hono/config'

// Hardware Sentry TrueSight Presentation Server REST API 11.1.00, official OpenAPI spec:
// https://api.apis.guru/v2/specs/truesight.local/11.1.00/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/truesight.local/11.1.00/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
