import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Kuberhealthy API v3, official OpenAPI spec:
  // https://github.com/kuberhealthy/kuberhealthy/blob/fe1aa5697a14ad5d4115aba7cfe05a7f8df4cc3a/openapi.yaml
  input: 'https://raw.githubusercontent.com/kuberhealthy/kuberhealthy/main/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
