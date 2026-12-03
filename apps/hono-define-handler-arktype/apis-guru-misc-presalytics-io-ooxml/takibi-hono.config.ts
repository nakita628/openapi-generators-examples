import { defineConfig } from 'takibi-hono/config'

// OOXML Automation 0.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/presalytics.io/ooxml/0.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/presalytics.io/ooxml/0.1.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
