import { defineConfig } from 'takibi-hono/config'

// Health Repository Provider Specifications for HIP 0.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-hip/0.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-hip/0.5/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
