import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Gitea API 0.0.0+GITEA-API-APP-VERSION, official OpenAPI spec:
  // https://github.com/go-gitea/gitea/blob/6775931eb49ef533ac767ab10bf914d0119e4908/templates/swagger/v1-openapi3.generated.json
  input: 'https://raw.githubusercontent.com/go-gitea/gitea/main/templates/swagger/v1-openapi3.generated.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
