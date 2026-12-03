import { defineConfig } from 'takibi-hono/config'

// Amazon S3 on Outposts 2017-07-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/s3outposts/2017-07-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/s3outposts/2017-07-25/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
