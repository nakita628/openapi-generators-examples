import { defineConfig } from 'takibi-hono/config'

// Remote Build Execution API v1alpha, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/remotebuildexecution/v1alpha/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/remotebuildexecution/v1alpha/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
