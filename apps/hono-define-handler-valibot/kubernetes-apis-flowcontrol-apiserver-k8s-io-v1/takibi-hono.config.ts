import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Kubernetes unversioned, official OpenAPI spec:
  // https://github.com/kubernetes/kubernetes/blob/4738781fff52b9985c3bbf68e3a745a6e974a414/api/openapi-spec/v3/apis__flowcontrol.apiserver.k8s.io__v1_openapi.json
  input: 'https://raw.githubusercontent.com/kubernetes/kubernetes/master/api/openapi-spec/v3/apis__flowcontrol.apiserver.k8s.io__v1_openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
