import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CodeArtifact 2018-09-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/codeartifact/2018-09-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/codeartifact/2018-09-22/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
