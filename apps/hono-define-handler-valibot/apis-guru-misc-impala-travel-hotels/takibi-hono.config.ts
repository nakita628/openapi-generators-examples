import { defineConfig } from 'takibi-hono/config'

// Impala Hotel Booking API 1.003, official OpenAPI spec:
// https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
