import { Hono } from 'hono'
import { getAssetsRenderIdHandler, getAssetsIdHandler, deleteAssetsIdHandler } from '../routes'

export const assetsHandler = new Hono()
  .get(
    '/assets/render/:id',
    getAssetsRenderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id',
    getAssetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/:id',
    deleteAssetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
