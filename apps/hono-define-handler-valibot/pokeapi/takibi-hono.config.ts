import { defineConfig } from 'takibi-hono/config'

// PokéAPI 2.10.0, official OpenAPI spec:
// https://github.com/PokeAPI/pokeapi/blob/de6760be38b60a3024f1d9054330ff265f0dc619/openapi.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/openapi.yml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
