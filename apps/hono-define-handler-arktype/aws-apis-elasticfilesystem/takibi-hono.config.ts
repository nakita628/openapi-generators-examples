import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Elastic File System 2015-02-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/elasticfilesystem/2015-02-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/elasticfilesystem/2015-02-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
