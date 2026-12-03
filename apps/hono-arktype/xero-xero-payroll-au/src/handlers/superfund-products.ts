import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  sValidator('query', type({ 'ABN?': 'string', 'USI?': 'string' })),
  sValidator('header', type({ 'xero-tenant-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
