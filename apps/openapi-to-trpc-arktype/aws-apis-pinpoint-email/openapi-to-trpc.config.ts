import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Amazon Pinpoint Email Service 2018-07-26, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/pinpoint-email/2018-07-26/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/pinpoint-email/2018-07-26/openapi.yaml',
  schema: 'arktype',
})
