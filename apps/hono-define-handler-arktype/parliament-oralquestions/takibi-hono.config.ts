import { defineConfig } from 'takibi-hono/config'

// House of Commons Oral and Written Questions API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/parliament.uk/oralquestions/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/parliament.uk/oralquestions/v1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
