import { Hono } from 'hono'
import { getMoviesItemIdSimilarHandler, getMoviesRecommendationsHandler } from '../routes'

export const moviesHandler = new Hono()
  .get(
    '/Movies/:itemId/Similar',
    getMoviesItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Movies/Recommendations',
    getMoviesRecommendationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
