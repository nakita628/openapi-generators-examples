import { defineConfig } from 'openapi-to-trpc'

// Backup for GKE API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/gkebackup/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/gkebackup/v1/openapi.yaml', schema: 'arktype' })
