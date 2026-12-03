import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Daytona 1.0, official OpenAPI spec:
  // https://github.com/daytonaio/daytona/blob/1bd2f45e4e1d1e332bc9b6064bccbce021d4debd/libs/api-client-go/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/daytonaio/daytona/v0.190.0/libs/api-client-go/api/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
