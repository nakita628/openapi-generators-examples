import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS EC2 Instance Connect 2018-04-02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ec2-instance-connect/2018-04-02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ec2-instance-connect/2018-04-02/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
