import { Hono } from 'hono'
import {
  getAlbumsHandler,
  postAlbumsHandler,
  putAlbumsAssetsHandler,
  getAlbumsStatisticsHandler,
  getAlbumsIdHandler,
  deleteAlbumsIdHandler,
  patchAlbumsIdHandler,
  putAlbumsIdAssetsHandler,
  deleteAlbumsIdAssetsHandler,
  getAlbumsIdMapMarkersHandler,
  putAlbumsIdUserUserIdHandler,
  deleteAlbumsIdUserUserIdHandler,
  putAlbumsIdUsersHandler,
} from '../routes'

export const albumsHandler = new Hono()
  .get(
    '/albums',
    getAlbumsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/albums',
    postAlbumsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/albums/assets',
    putAlbumsAssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/albums/statistics',
    getAlbumsStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/albums/:id',
    getAlbumsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/albums/:id',
    deleteAlbumsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/albums/:id',
    patchAlbumsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/albums/:id/assets',
    putAlbumsIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/albums/:id/assets',
    deleteAlbumsIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/albums/:id/map-markers',
    getAlbumsIdMapMarkersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/albums/:id/user/:userId',
    putAlbumsIdUserUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/albums/:id/user/:userId',
    deleteAlbumsIdUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/albums/:id/users',
    putAlbumsIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
