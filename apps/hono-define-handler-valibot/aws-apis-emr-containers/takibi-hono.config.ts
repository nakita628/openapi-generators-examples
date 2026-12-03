import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon EMR Containers 2020-10-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/emr-containers/2020-10-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/emr-containers/2020-10-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
