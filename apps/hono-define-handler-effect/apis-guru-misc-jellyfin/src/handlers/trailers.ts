import { Hono } from 'hono'
import { getTrailersHandler, getTrailersItemIdSimilarHandler } from '../routes'

export const trailersHandler = new Hono()
  .get(
    '/Trailers',
    getTrailersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Trailers/:itemId/Similar',
    getTrailersItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
