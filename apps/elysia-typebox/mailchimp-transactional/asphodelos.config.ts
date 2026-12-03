import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Mailchimp Transactional API 1.4.0, official OpenAPI spec:
  // https://github.com/mailchimp/mailchimp-client-lib-codegen/blob/74feb256f8ba8bb9d5a322de83c92b42306831fd/spec/transactional.openapi.json
  input: 'https://raw.githubusercontent.com/mailchimp/mailchimp-client-lib-codegen/main/spec/transactional.openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
