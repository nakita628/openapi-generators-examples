import { Hono } from 'hono'
import { getAlbumsItemIdInstantMixHandler, getAlbumsItemIdSimilarHandler } from '../routes'

export const albumsHandler = new Hono()
  .get(
    '/Albums/:itemId/InstantMix',
    getAlbumsItemIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Albums/:itemId/Similar',
    getAlbumsItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
