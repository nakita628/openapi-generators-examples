import { Hono } from 'hono'
import { getAlbumsIdInstantMixHandler, getAlbumsItemIdSimilarHandler } from '../routes'

export const albumsHandler = new Hono()
  .get(
    '/Albums/:id/InstantMix',
    getAlbumsIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Albums/:itemId/Similar',
    getAlbumsItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
