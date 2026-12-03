import { Hono } from 'hono'
import { getAssetsIdHandler } from '../routes'

export const assetsHandler = new Hono().get(
  '/assets/:id',
  getAssetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
