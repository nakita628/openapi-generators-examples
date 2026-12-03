import { Hono } from 'hono'
import {
  getArtistsHandler,
  getArtistsNameHandler,
  getArtistsAlbumArtistsHandler,
  getArtistsNameImagesImageTypeImageIndexHandler,
  headArtistsNameImagesImageTypeImageIndexHandler,
  getArtistsItemIdInstantMixHandler,
  getArtistsItemIdSimilarHandler,
} from '../routes'

export const artistsHandler = new Hono()
  .get(
    '/Artists',
    getArtistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Artists/:name',
    getArtistsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Artists/AlbumArtists',
    getArtistsAlbumArtistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Artists/:name/Images/:imageType/:imageIndex',
    getArtistsNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Artists/:name/Images/:imageType/:imageIndex',
    headArtistsNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Artists/:itemId/InstantMix',
    getArtistsItemIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Artists/:itemId/Similar',
    getArtistsItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
