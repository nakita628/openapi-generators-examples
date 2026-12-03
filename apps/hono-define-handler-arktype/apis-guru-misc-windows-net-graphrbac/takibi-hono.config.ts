import { defineConfig } from 'takibi-hono/config'

// GraphRbacManagementClient 1.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/windows.net/graphrbac/1.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/windows.net/graphrbac/1.6/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
