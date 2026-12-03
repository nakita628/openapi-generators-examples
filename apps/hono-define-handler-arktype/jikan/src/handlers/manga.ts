import { Hono } from 'hono'
import {
  getMangaIdFullHandler,
  getMangaIdHandler,
  getMangaIdCharactersHandler,
  getMangaIdNewsHandler,
  getMangaIdForumHandler,
  getMangaIdPicturesHandler,
  getMangaIdStatisticsHandler,
  getMangaIdMoreinfoHandler,
  getMangaIdRecommendationsHandler,
  getMangaIdUserupdatesHandler,
  getMangaIdReviewsHandler,
  getMangaIdRelationsHandler,
  getMangaIdExternalHandler,
  getMangaHandler,
} from '../routes'

export const mangaHandler = new Hono()
  .get(
    '/manga/:id/full',
    getMangaIdFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id',
    getMangaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/characters',
    getMangaIdCharactersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/news',
    getMangaIdNewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/forum',
    getMangaIdForumHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/pictures',
    getMangaIdPicturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/statistics',
    getMangaIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/moreinfo',
    getMangaIdMoreinfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/recommendations',
    getMangaIdRecommendationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/userupdates',
    getMangaIdUserupdatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/reviews',
    getMangaIdReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/relations',
    getMangaIdRelationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga/:id/external',
    getMangaIdExternalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/manga',
    getMangaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
