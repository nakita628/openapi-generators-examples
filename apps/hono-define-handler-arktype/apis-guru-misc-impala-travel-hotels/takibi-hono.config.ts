import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Impala Hotel Booking API 1.003, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
