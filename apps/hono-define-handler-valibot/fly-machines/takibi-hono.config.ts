import { defineConfig } from 'takibi-hono/config'

// Fly Machines API 1.0, official OpenAPI spec:
// https://github.com/superfly/fly-openapi-sdk/blob/f0c59fb585f616492629684c3cd11456a49efb97/go/api/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/superfly/fly-openapi-sdk/main/go/api/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
