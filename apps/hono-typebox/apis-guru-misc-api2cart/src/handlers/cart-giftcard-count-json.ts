import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartGiftcardCountJsonHandler = new Hono().get(
  '/cart.giftcard.count.json',
  tbValidator('query', Type.Object({ store_id: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
