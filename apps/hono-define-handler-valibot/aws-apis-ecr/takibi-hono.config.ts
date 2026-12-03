import { defineConfig } from 'takibi-hono/config'

// Amazon EC2 Container Registry 2015-09-21, official OpenAPI spec:
// https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/amazonaws.com/ecr/2015-09-21/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/amazonaws.com/ecr/2015-09-21/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
