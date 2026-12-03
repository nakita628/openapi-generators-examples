import { defineConfig } from 'takibi-hono/config'

// Managed Service for Microsoft Active Directory API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/managedidentities/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/managedidentities/v1alpha1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
