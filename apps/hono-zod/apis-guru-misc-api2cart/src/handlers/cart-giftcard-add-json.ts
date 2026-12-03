import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartGiftcardAddJsonHandler = new Hono().post(
  '/cart.giftcard.add.json',
  sValidator(
    'query',
    z.object({
      amount: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      code: z.string().exactOptional(),
      owner_email: z.string().exactOptional(),
      recipient_email: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
