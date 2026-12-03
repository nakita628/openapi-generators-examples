import { initTRPC } from '@trpc/server'
import { bestPodcastsRouter } from './best-podcasts'
import { curatedPodcastsRouter } from './curated-podcasts'
import { episodesRouter } from './episodes'
import { genresRouter } from './genres'
import { justListenRouter } from './just-listen'
import { languagesRouter } from './languages'
import { playlistsRouter } from './playlists'
import { podcastsRouter } from './podcasts'
import { regionsRouter } from './regions'
import { relatedSearchesRouter } from './related-searches'
import { searchRouter } from './search'
import { spellcheckRouter } from './spellcheck'
import { trendingSearchesRouter } from './trending-searches'
import { typeaheadRouter } from './typeahead'

const t = initTRPC.create()

export const appRouter = t.router({
  bestPodcasts: bestPodcastsRouter,
  curatedPodcasts: curatedPodcastsRouter,
  episodes: episodesRouter,
  genres: genresRouter,
  justListen: justListenRouter,
  languages: languagesRouter,
  playlists: playlistsRouter,
  podcasts: podcastsRouter,
  regions: regionsRouter,
  relatedSearches: relatedSearchesRouter,
  search: searchRouter,
  spellcheck: spellcheckRouter,
  trendingSearches: trendingSearchesRouter,
  typeahead: typeaheadRouter,
})
