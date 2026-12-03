import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // PortainerCE API 2.45.4, official OpenAPI spec:
  // https://raw.githubusercontent.com/portainer/portainer/release/2.45/api/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/portainer/portainer/release/2.45/api/docs/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
