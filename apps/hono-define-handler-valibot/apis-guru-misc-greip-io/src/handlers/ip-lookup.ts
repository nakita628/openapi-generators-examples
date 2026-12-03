import { Hono } from 'hono'
import { getIPLookupHandler } from '../routes'

export const ipLookupHandler = new Hono().get(
  '/IPLookup',
  getIPLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
