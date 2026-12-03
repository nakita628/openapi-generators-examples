import { Hono } from 'hono'
import { getUaLookupHandler } from '../routes'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  getUaLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
