import { defineConfig } from 'asphodelos'

export default defineConfig({
  // WuKongIM API 2.0.0, official OpenAPI spec:
  // https://github.com/WuKongIM/WuKongIM/blob/9557e677ab67327714dc752bb5a06985b12b0507/resources/api/openapi.json
  input: 'https://raw.githubusercontent.com/WuKongIM/WuKongIM/main/resources/api/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
