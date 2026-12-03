import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Kubernetes unversioned, official OpenAPI spec:
  // https://github.com/kubernetes/kubernetes/blob/4738781fff52b9985c3bbf68e3a745a6e974a414/api/openapi-spec/v3/apis__flowcontrol.apiserver.k8s.io__v1_openapi.json
  input: 'https://raw.githubusercontent.com/kubernetes/kubernetes/master/api/openapi-spec/v3/apis__flowcontrol.apiserver.k8s.io__v1_openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
