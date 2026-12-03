import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartGiftcardAddJsonHandler = new Hono().post(
  '/cart.giftcard.add.json',
  sValidator(
    'query',
    v.object({
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      code: v.optional(v.string()),
      owner_email: v.optional(v.string()),
      recipient_email: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
