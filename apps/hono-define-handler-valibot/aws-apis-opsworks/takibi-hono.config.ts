import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS OpsWorks 2013-02-18, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/opsworks/2013-02-18/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/opsworks/2013-02-18/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
