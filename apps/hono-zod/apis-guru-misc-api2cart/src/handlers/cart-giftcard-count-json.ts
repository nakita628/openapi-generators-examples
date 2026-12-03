import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartGiftcardCountJsonHandler = new Hono().get(
  '/cart.giftcard.count.json',
  sValidator('query', z.object({ store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
