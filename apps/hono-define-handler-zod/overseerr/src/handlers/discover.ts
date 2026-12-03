import { Hono } from 'hono'
import {
  getDiscoverMoviesHandler,
  getDiscoverMoviesGenreGenreIdHandler,
  getDiscoverMoviesLanguageLanguageHandler,
  getDiscoverMoviesStudioStudioIdHandler,
  getDiscoverMoviesUpcomingHandler,
  getDiscoverTvHandler,
  getDiscoverTvLanguageLanguageHandler,
  getDiscoverTvGenreGenreIdHandler,
  getDiscoverTvNetworkNetworkIdHandler,
  getDiscoverTvUpcomingHandler,
  getDiscoverTrendingHandler,
  getDiscoverKeywordKeywordIdMoviesHandler,
  getDiscoverGenresliderMovieHandler,
  getDiscoverGenresliderTvHandler,
  getDiscoverWatchlistHandler,
} from '../routes'

export const discoverHandler = new Hono()
  .get(
    '/discover/movies',
    getDiscoverMoviesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/movies/genre/:genreId',
    getDiscoverMoviesGenreGenreIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/movies/language/:language',
    getDiscoverMoviesLanguageLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/movies/studio/:studioId',
    getDiscoverMoviesStudioStudioIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/movies/upcoming',
    getDiscoverMoviesUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/tv',
    getDiscoverTvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/tv/language/:language',
    getDiscoverTvLanguageLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/tv/genre/:genreId',
    getDiscoverTvGenreGenreIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/tv/network/:networkId',
    getDiscoverTvNetworkNetworkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/tv/upcoming',
    getDiscoverTvUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/trending',
    getDiscoverTrendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/keyword/:keywordId/movies',
    getDiscoverKeywordKeywordIdMoviesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/genreslider/movie',
    getDiscoverGenresliderMovieHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/genreslider/tv',
    getDiscoverGenresliderTvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discover/watchlist',
    getDiscoverWatchlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
