import { Hono } from 'hono'
import { getMediaAssetsHandler, getMediaAssetsIdHandler } from '../routes'

export const mediaAssetsHandler = new Hono()
  .get(
    '/media_assets',
    getMediaAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media_assets/:id',
    getMediaAssetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
