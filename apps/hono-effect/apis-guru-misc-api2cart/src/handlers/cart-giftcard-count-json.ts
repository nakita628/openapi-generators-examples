import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cartGiftcardCountJsonHandler = new Hono().get(
  '/cart.giftcard.count.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ store_id: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
