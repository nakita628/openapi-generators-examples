import { Hono } from 'hono'
import { getHlrLookupHandler } from '../routes'

export const hlrLookupHandler = new Hono().get(
  '/hlr-lookup',
  getHlrLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
