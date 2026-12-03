import { defineConfig } from 'takibi-hono/config'

// Swagger2OpenAPI Converter 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mermade.org.uk/openapi-converter/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mermade.org.uk/openapi-converter/1.0.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
