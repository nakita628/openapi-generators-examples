import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Event Notification API Specification - TPP Endpoints 3.1.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openbanking.org.uk/event-notifications-openapi/3.1.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/event-notifications-openapi/3.1.7/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
