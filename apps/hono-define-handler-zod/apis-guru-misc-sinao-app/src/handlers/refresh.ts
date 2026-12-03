import { Hono } from 'hono'
import { getRefreshHandler } from '../routes'

export const refreshHandler = new Hono().get(
  '/refresh',
  getRefreshHandler(async (c) => { throw new Error('Not implemented') }),
)
