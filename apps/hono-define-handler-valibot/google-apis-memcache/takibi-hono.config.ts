import { defineConfig } from 'takibi-hono/config'

// Cloud Memorystore for Memcached API v1beta2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/memcache/v1beta2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/memcache/v1beta2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
