import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Firezone API 1.0.0, official OpenAPI spec:
  // https://github.com/firezone/firezone/blob/0f4dedf9e09ad21d8386ebd0d1d6eed34cbc12f8/elixir/priv/static/openapi.json
  input: 'https://raw.githubusercontent.com/firezone/firezone/main/elixir/priv/static/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
