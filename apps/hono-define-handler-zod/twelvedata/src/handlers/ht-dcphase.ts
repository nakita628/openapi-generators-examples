import { Hono } from 'hono'
import { getHtDcphaseHandler } from '../routes'

export const htDcphaseHandler = new Hono().get(
  '/ht_dcphase',
  getHtDcphaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
