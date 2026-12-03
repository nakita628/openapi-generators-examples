import { Hono } from 'hono'
import { getTrailersItemIdSimilarHandler, getTrailersHandler } from '../routes'

export const trailersHandler = new Hono()
  .get(
    '/Trailers/:itemId/Similar',
    getTrailersItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Trailers',
    getTrailersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
