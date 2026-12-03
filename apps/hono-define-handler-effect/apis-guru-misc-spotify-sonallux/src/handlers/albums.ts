import { Hono } from 'hono'
import { getAlbumsHandler, getAlbumsIdHandler, getAlbumsIdTracksHandler } from '../routes'

export const albumsHandler = new Hono()
  .get(
    '/albums',
    getAlbumsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/albums/:id',
    getAlbumsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/albums/:id/tracks',
    getAlbumsIdTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
