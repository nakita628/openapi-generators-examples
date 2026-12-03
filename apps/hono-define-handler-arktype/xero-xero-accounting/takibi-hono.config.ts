import { defineConfig } from 'takibi-hono/config'

// Xero Accounting API 20.1.0, official OpenAPI spec:
// https://github.com/XeroAPI/Xero-OpenAPI/blob/cad38324682120cf646043331583cd1e146e7d63/xero_accounting.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero_accounting.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
