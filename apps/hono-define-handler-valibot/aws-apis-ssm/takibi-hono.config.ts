import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Simple Systems Manager (SSM) 2014-11-06, official OpenAPI spec:
  // https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/amazonaws.com/ssm/2014-11-06/openapi.yaml
  input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/amazonaws.com/ssm/2014-11-06/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
