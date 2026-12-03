import { Hono } from 'hono'
import {
  getMoviesAnticipatedHandler,
  getMoviesBoxofficeHandler,
  getMoviesCollectedPeriodHandler,
  getMoviesPlayedPeriodHandler,
  getMoviesPopularHandler,
  getMoviesRecommendedPeriodHandler,
  getMoviesTrendingHandler,
  getMoviesUpdatesIdStartDateHandler,
  getMoviesUpdatesStartDateHandler,
  getMoviesWatchedPeriodHandler,
  getMoviesIdHandler,
  getMoviesIdAliasesHandler,
  getMoviesIdCommentsSortHandler,
  getMoviesIdListsTypeSortHandler,
  getMoviesIdPeopleHandler,
  getMoviesIdRatingsHandler,
  getMoviesIdRelatedHandler,
  getMoviesIdReleasesCountryHandler,
  getMoviesIdStatsHandler,
  getMoviesIdStudiosHandler,
  getMoviesIdTranslationsLanguageHandler,
  getMoviesIdWatchingHandler,
} from '../routes'

export const moviesHandler = new Hono()
  .get(
    '/movies/anticipated',
    getMoviesAnticipatedHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/boxoffice',
    getMoviesBoxofficeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/collected/:period',
    getMoviesCollectedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/played/:period',
    getMoviesPlayedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/popular',
    getMoviesPopularHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/recommended/:period',
    getMoviesRecommendedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/trending',
    getMoviesTrendingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/updates/id/:start_date',
    getMoviesUpdatesIdStartDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/updates/:start_date',
    getMoviesUpdatesStartDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/watched/:period',
    getMoviesWatchedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id',
    getMoviesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/aliases',
    getMoviesIdAliasesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/comments/:sort',
    getMoviesIdCommentsSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/lists/:type/:sort',
    getMoviesIdListsTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/people',
    getMoviesIdPeopleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/ratings',
    getMoviesIdRatingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/related',
    getMoviesIdRelatedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/releases/:country',
    getMoviesIdReleasesCountryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/stats',
    getMoviesIdStatsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/studios',
    getMoviesIdStudiosHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/translations/:language',
    getMoviesIdTranslationsLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movies/:id/watching',
    getMoviesIdWatchingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
