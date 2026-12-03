import { Elysia } from 'elysia'
import { autocompleteSuggestions } from './modules/autocompleteSuggestions'
import { banners } from './modules/banners'
import { correctionSearch } from './modules/correctionSearch'
import { facets } from './modules/facets'
import { productSearch } from './modules/productSearch'
import { searchSuggestions } from './modules/searchSuggestions'
import { topSearches } from './modules/topSearches'

export const app = new Elysia()
  .use(autocompleteSuggestions)
  .use(banners)
  .use(correctionSearch)
  .use(facets)
  .use(productSearch)
  .use(searchSuggestions)
  .use(topSearches)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
