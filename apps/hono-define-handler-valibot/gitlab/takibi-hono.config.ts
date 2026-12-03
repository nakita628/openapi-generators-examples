import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // GitLab REST API 19.7, official OpenAPI spec:
  // https://gitlab.com/gitlab-org/gitlab/-/blob/62176ddfe68402d99ff8ae3ae107c7fe2838e8ea/doc/api/openapi/openapi_v3.yaml
  input: 'https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
