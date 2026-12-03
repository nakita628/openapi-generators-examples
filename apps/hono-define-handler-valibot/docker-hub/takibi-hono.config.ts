import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Docker HUB API 2-beta, official OpenAPI spec:
  // https://docs.docker.com/reference/api/hub/latest.yaml
  input: 'https://docs.docker.com/reference/api/hub/latest.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
