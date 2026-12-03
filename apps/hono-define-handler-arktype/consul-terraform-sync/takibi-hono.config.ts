import { defineConfig } from 'takibi-hono/config'

// CTS API 1.0.0, official OpenAPI spec:
// https://github.com/hashicorp/consul-terraform-sync/blob/e91e8f073eef1522dbbf936aa038d3625246b55b/api/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/hashicorp/consul-terraform-sync/main/api/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
