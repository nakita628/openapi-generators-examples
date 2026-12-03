import { defineConfig } from 'takibi-hono/config'

// EC2 Image Builder 2019-12-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/imagebuilder/2019-12-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/imagebuilder/2019-12-02/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
