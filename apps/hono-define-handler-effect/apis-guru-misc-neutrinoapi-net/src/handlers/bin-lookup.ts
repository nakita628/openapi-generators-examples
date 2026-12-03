import { Hono } from 'hono'
import { getBinLookupHandler } from '../routes'

export const binLookupHandler = new Hono().get(
  '/bin-lookup',
  getBinLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
