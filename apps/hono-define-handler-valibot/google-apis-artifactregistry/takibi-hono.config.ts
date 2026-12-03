import { defineConfig } from 'takibi-hono/config'

// Artifact Registry API v1beta2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/artifactregistry/v1beta2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/artifactregistry/v1beta2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
