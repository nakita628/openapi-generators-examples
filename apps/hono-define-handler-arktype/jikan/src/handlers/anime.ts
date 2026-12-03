import { Hono } from 'hono'
import {
  getAnimeIdFullHandler,
  getAnimeIdHandler,
  getAnimeIdCharactersHandler,
  getAnimeIdStaffHandler,
  getAnimeIdEpisodesHandler,
  getAnimeIdEpisodesEpisodeHandler,
  getAnimeIdNewsHandler,
  getAnimeIdForumHandler,
  getAnimeIdVideosHandler,
  getAnimeIdVideosEpisodesHandler,
  getAnimeIdPicturesHandler,
  getAnimeIdStatisticsHandler,
  getAnimeIdMoreinfoHandler,
  getAnimeIdRecommendationsHandler,
  getAnimeIdUserupdatesHandler,
  getAnimeIdReviewsHandler,
  getAnimeIdRelationsHandler,
  getAnimeIdThemesHandler,
  getAnimeIdExternalHandler,
  getAnimeIdStreamingHandler,
  getAnimeHandler,
} from '../routes'

export const animeHandler = new Hono()
  .get(
    '/anime/:id/full',
    getAnimeIdFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id',
    getAnimeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/characters',
    getAnimeIdCharactersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/staff',
    getAnimeIdStaffHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/episodes',
    getAnimeIdEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/episodes/:episode',
    getAnimeIdEpisodesEpisodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/news',
    getAnimeIdNewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/forum',
    getAnimeIdForumHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/videos',
    getAnimeIdVideosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/videos/episodes',
    getAnimeIdVideosEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/pictures',
    getAnimeIdPicturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/statistics',
    getAnimeIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/moreinfo',
    getAnimeIdMoreinfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/recommendations',
    getAnimeIdRecommendationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/userupdates',
    getAnimeIdUserupdatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/reviews',
    getAnimeIdReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/relations',
    getAnimeIdRelationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/themes',
    getAnimeIdThemesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/external',
    getAnimeIdExternalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime/:id/streaming',
    getAnimeIdStreamingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anime',
    getAnimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
