import { Hono } from 'hono'
import { getAssetsHandler } from '../routes'

export const assetsHandler = new Hono().get(
  '/assets',
  getAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
