import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  sValidator('query', v.partial(v.object({ ABN: v.string(), USI: v.string() }))),
  sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
