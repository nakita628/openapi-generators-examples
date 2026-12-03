import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartGiftcardCountJsonHandler = new Hono().get(
  '/cart.giftcard.count.json',
  sValidator('query', v.partial(v.object({ store_id: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
