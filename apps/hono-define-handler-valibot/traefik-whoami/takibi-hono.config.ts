import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // whoami API 1.0.0, official OpenAPI spec:
  // https://github.com/traefik/whoami/blob/1ce75d01b6978863647da42557a707a479da3a51/openapi.yaml
  input: 'https://raw.githubusercontent.com/traefik/whoami/master/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
