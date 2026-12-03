import { Hono } from 'hono'
import { getRegionsHandler } from '../routes'

export const regionsHandler = new Hono().get(
  '/regions',
  getRegionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
