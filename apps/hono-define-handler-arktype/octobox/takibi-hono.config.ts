import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Octobox 1.0.0, official OpenAPI spec:
  // https://github.com/octobox/octobox/blob/1a51ed08060621c4f0a63b8a337ac9f2720bd5ed/openapi.yaml
  input: 'https://raw.githubusercontent.com/octobox/octobox/main/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
