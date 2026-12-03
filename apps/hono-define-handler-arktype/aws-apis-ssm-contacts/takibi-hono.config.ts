import { defineConfig } from 'takibi-hono/config'

// AWS Systems Manager Incident Manager Contacts 2021-05-03, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ssm-contacts/2021-05-03/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ssm-contacts/2021-05-03/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
