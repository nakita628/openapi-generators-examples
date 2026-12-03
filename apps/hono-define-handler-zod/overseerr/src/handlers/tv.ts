import { Hono } from 'hono'
import {
  getTvTvIdHandler,
  getTvTvIdSeasonSeasonIdHandler,
  getTvTvIdRecommendationsHandler,
  getTvTvIdSimilarHandler,
  getTvTvIdRatingsHandler,
} from '../routes'

export const tvHandler = new Hono()
  .get(
    '/tv/:tvId',
    getTvTvIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tv/:tvId/season/:seasonId',
    getTvTvIdSeasonSeasonIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tv/:tvId/recommendations',
    getTvTvIdRecommendationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tv/:tvId/similar',
    getTvTvIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tv/:tvId/ratings',
    getTvTvIdRatingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
