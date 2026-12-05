import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Apicurio Registry API [v2] 2.6.x, official OpenAPI spec:
  // https://github.com/Apicurio/apicurio-registry/blob/ba838529f7dc6543c4422bb3f30dca1c79ec011b/app/src/main/resources-unfiltered/META-INF/resources/api-specifications/registry/v2/openapi.json
  input: 'https://raw.githubusercontent.com/Apicurio/apicurio-registry/main/app/src/main/resources-unfiltered/META-INF/resources/api-specifications/registry/v2/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
