import { defineConfig } from 'takibi-hono/config'

// Cloud Debugger API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/clouddebugger/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/clouddebugger/v2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
