import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const findEligibleItemsHandler = new Hono().get(
  '/find_eligible_items',
  sValidator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
  sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
