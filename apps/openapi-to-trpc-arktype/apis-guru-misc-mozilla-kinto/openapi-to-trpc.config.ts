import { defineConfig } from 'openapi-to-trpc'

// Remote Settings PROD 1.22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml', schema: 'arktype' })
