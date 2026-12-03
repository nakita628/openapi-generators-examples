import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const findEligibleItemsHandler = new Hono().get(
  '/find_eligible_items',
  sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
  sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
