import { defineConfig } from 'takibi-hono/config'

// Traccar 5.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/traccar.org/5.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/traccar.org/5.6/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
