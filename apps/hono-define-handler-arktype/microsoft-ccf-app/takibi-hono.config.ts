import { defineConfig } from 'takibi-hono/config'

// CCF Sample Logging App 2.8.6, official OpenAPI spec:
// https://github.com/microsoft/CCF/blob/5c17f9e1561819870da54ee2681c968e77a1d753/doc/schemas/app_openapi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/app_openapi.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
