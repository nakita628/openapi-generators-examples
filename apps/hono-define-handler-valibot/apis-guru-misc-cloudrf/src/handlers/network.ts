import { Hono } from 'hono'
import { getNetworkHandler } from '../routes'

export const networkHandler = new Hono().get(
  '/network',
  getNetworkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
