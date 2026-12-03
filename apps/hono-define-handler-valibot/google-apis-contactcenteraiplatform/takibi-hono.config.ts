import { defineConfig } from 'takibi-hono/config'

// Contact Center AI Platform API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/contactcenteraiplatform/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/contactcenteraiplatform/v1alpha1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
