import { defineConfig } from 'takibi-hono/config'

// AWS Service Catalog App Registry 2020-06-24, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog-appregistry/2020-06-24/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog-appregistry/2020-06-24/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
