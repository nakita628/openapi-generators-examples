import { Hono } from 'hono'
import {
  getArtistsHandler,
  getArtistsIdHandler,
  getArtistsIdAlbumsHandler,
  getArtistsIdRelatedArtistsHandler,
  getArtistsIdTopTracksHandler,
} from '../routes'

export const artistsHandler = new Hono()
  .get(
    '/artists',
    getArtistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/artists/:id',
    getArtistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/artists/:id/albums',
    getArtistsIdAlbumsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/artists/:id/related-artists',
    getArtistsIdRelatedArtistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/artists/:id/top-tracks',
    getArtistsIdTopTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
