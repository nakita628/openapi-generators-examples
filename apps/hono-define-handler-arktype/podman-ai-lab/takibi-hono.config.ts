import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Podman Desktop AI Lab API 0.0.1, official OpenAPI spec:
  // https://github.com/containers/podman-desktop-extension-ai-lab/blob/a2ae24752276adba33568961efe0069747cf1705/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/containers/podman-desktop-extension-ai-lab/main/api/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
