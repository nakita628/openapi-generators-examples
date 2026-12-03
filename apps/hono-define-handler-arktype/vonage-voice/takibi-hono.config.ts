import { defineConfig } from 'takibi-hono/config'

// Voice API 1.3.10, official OpenAPI spec:
// https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/nexmo.com/voice/1.3.10/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/nexmo.com/voice/1.3.10/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
