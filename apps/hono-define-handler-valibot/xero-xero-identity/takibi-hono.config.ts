import { defineConfig } from 'takibi-hono/config'

// Xero OAuth 2 Identity Service API 20.1.0, official OpenAPI spec:
// https://github.com/XeroAPI/Xero-OpenAPI/blob/cad38324682120cf646043331583cd1e146e7d63/xero-identity.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-identity.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
