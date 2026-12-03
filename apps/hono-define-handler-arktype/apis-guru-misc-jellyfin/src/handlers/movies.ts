import { Hono } from 'hono'
import { getMoviesRecommendationsHandler, getMoviesItemIdSimilarHandler } from '../routes'

export const moviesHandler = new Hono()
  .get(
    '/Movies/Recommendations',
    getMoviesRecommendationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Movies/:itemId/Similar',
    getMoviesItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
