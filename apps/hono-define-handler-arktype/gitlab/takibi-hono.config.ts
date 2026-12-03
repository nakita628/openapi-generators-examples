import { defineConfig } from 'takibi-hono/config'

// GitLab REST API 19.7, official OpenAPI spec:
// https://gitlab.com/gitlab-org/gitlab/-/blob/8d5a8b2b0e446a15789dfbe06544b93c63e83a64/doc/api/openapi/openapi_v3.yaml
export default defineConfig({ input: 'https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
