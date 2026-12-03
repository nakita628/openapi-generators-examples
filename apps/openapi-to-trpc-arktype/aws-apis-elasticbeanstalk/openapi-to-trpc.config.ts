import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // AWS Elastic Beanstalk 2010-12-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/elasticbeanstalk/2010-12-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/elasticbeanstalk/2010-12-01/openapi.yaml',
  schema: 'arktype',
})
