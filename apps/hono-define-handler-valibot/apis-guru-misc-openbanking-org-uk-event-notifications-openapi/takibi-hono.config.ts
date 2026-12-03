import { defineConfig } from 'takibi-hono/config'

// Event Notification API Specification - TPP Endpoints 3.1.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openbanking.org.uk/event-notifications-openapi/3.1.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/event-notifications-openapi/3.1.7/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
