import { Hono } from 'hono'
import {
  getShowsAnticipatedHandler,
  getShowsCollectedPeriodHandler,
  getShowsPlayedPeriodHandler,
  getShowsPopularHandler,
  getShowsRecommendedPeriodHandler,
  getShowsTrendingHandler,
  getShowsUpdatesIdStartDateHandler,
  getShowsUpdatesStartDateHandler,
  getShowsWatchedPeriodHandler,
  getShowsIdHandler,
  getShowsIdAliasesHandler,
  getShowsIdCertificationsHandler,
  getShowsIdCommentsSortHandler,
  getShowsIdLastEpisodeHandler,
  getShowsIdListsTypeSortHandler,
  getShowsIdNextEpisodeHandler,
  getShowsIdPeopleHandler,
  getShowsIdProgressCollectionHandler,
  getShowsIdProgressWatchedHandler,
  postShowsIdProgressWatchedResetHandler,
  deleteShowsIdProgressWatchedResetHandler,
  getShowsIdRatingsHandler,
  getShowsIdRelatedHandler,
  getShowsIdSeasonsHandler,
  getShowsIdSeasonsSeasonHandler,
  getShowsIdSeasonsSeasonCommentsSortHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodeHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodePeopleHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodeRatingsHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodeStatsHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageHandler,
  getShowsIdSeasonsSeasonEpisodesEpisodeWatchingHandler,
  getShowsIdSeasonsSeasonListsTypeSortHandler,
  getShowsIdSeasonsSeasonPeopleHandler,
  getShowsIdSeasonsSeasonRatingsHandler,
  getShowsIdSeasonsSeasonStatsHandler,
  getShowsIdSeasonsSeasonTranslationsLanguageHandler,
  getShowsIdSeasonsSeasonWatchingHandler,
  getShowsIdStatsHandler,
  getShowsIdStudiosHandler,
  getShowsIdTranslationsLanguageHandler,
  getShowsIdWatchingHandler,
} from '../routes'

export const showsHandler = new Hono()
  .get(
    '/shows/anticipated',
    getShowsAnticipatedHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/collected/:period',
    getShowsCollectedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/played/:period',
    getShowsPlayedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/popular',
    getShowsPopularHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/recommended/:period',
    getShowsRecommendedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/trending',
    getShowsTrendingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/updates/id/:start_date',
    getShowsUpdatesIdStartDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/updates/:start_date',
    getShowsUpdatesStartDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/watched/:period',
    getShowsWatchedPeriodHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id',
    getShowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/aliases',
    getShowsIdAliasesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/certifications',
    getShowsIdCertificationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/comments/:sort',
    getShowsIdCommentsSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/last_episode',
    getShowsIdLastEpisodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/lists/:type/:sort',
    getShowsIdListsTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/next_episode',
    getShowsIdNextEpisodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/people',
    getShowsIdPeopleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/progress/collection',
    getShowsIdProgressCollectionHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/progress/watched',
    getShowsIdProgressWatchedHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shows/:id/progress/watched/reset',
    postShowsIdProgressWatchedResetHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shows/:id/progress/watched/reset',
    deleteShowsIdProgressWatchedResetHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/ratings',
    getShowsIdRatingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/related',
    getShowsIdRelatedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons',
    getShowsIdSeasonsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season',
    getShowsIdSeasonsSeasonHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/comments/:sort',
    getShowsIdSeasonsSeasonCommentsSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode',
    getShowsIdSeasonsSeasonEpisodesEpisodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/comments/:sort',
    getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/lists/:type/:sort',
    getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/people',
    getShowsIdSeasonsSeasonEpisodesEpisodePeopleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/ratings',
    getShowsIdSeasonsSeasonEpisodesEpisodeRatingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/stats',
    getShowsIdSeasonsSeasonEpisodesEpisodeStatsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/translations/:language',
    getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/watching',
    getShowsIdSeasonsSeasonEpisodesEpisodeWatchingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/lists/:type/:sort',
    getShowsIdSeasonsSeasonListsTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/people',
    getShowsIdSeasonsSeasonPeopleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/ratings',
    getShowsIdSeasonsSeasonRatingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/stats',
    getShowsIdSeasonsSeasonStatsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/translations/:language',
    getShowsIdSeasonsSeasonTranslationsLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/seasons/:season/watching',
    getShowsIdSeasonsSeasonWatchingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/stats',
    getShowsIdStatsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/studios',
    getShowsIdStudiosHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/translations/:language',
    getShowsIdTranslationsLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id/watching',
    getShowsIdWatchingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
