import { defineConfig } from 'takibi-hono/config'

// Xero Webhooks API 20.1.0, official OpenAPI spec:
// https://github.com/XeroAPI/Xero-OpenAPI/blob/cad38324682120cf646043331583cd1e146e7d63/xero-webhooks.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-webhooks.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
