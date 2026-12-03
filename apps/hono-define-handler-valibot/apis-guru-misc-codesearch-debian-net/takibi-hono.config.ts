import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Debian Code Search 1.4.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/codesearch.debian.net/1.4.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/codesearch.debian.net/1.4.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
