import { defineConfig } from 'takibi-hono/config'

// Amazon EMR Containers 2020-10-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/emr-containers/2020-10-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/emr-containers/2020-10-01/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
