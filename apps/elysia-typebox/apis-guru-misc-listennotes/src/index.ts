import { Elysia } from 'elysia'
import { bestPodcasts } from './modules/bestPodcasts'
import { curatedPodcasts } from './modules/curatedPodcasts'
import { episodes } from './modules/episodes'
import { genres } from './modules/genres'
import { justListen } from './modules/justListen'
import { languages } from './modules/languages'
import { playlists } from './modules/playlists'
import { podcasts } from './modules/podcasts'
import { regions } from './modules/regions'
import { relatedSearches } from './modules/relatedSearches'
import { search } from './modules/search'
import { spellcheck } from './modules/spellcheck'
import { trendingSearches } from './modules/trendingSearches'
import { typeahead } from './modules/typeahead'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(bestPodcasts)
  .use(curatedPodcasts)
  .use(episodes)
  .use(genres)
  .use(justListen)
  .use(languages)
  .use(playlists)
  .use(podcasts)
  .use(regions)
  .use(relatedSearches)
  .use(search)
  .use(spellcheck)
  .use(trendingSearches)
  .use(typeahead)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
