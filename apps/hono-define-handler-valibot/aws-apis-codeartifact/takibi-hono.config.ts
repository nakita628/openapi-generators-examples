import { defineConfig } from 'takibi-hono/config'

// CodeArtifact 2018-09-22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codeartifact/2018-09-22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codeartifact/2018-09-22/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
