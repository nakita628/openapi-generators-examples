import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartGiftcardCountJsonHandler = new Hono().get(
  '/cart.giftcard.count.json',
  sValidator('query', type({ 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
