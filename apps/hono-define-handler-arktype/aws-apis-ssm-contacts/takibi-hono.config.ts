import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Systems Manager Incident Manager Contacts 2021-05-03, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ssm-contacts/2021-05-03/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ssm-contacts/2021-05-03/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
