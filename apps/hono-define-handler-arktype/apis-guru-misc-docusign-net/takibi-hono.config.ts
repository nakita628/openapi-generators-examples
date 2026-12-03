import { defineConfig } from 'takibi-hono/config'

// DocuSign REST API v2.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/docusign.net/v2.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/docusign.net/v2.1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
