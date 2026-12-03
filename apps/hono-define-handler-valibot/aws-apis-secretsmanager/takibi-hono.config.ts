import { defineConfig } from 'takibi-hono/config'

// AWS Secrets Manager 2017-10-17, official OpenAPI spec:
// https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/amazonaws.com/secretsmanager/2017-10-17/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/amazonaws.com/secretsmanager/2017-10-17/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
