import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categorizeHandler = new Hono().post(
  '/categorize',
  sValidator(
    'form',
    z.object({
      type: z.string().meta({ description: 'type of the transaction (default: unknown)' }),
      value: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'value of the transaction' }),
      wording: z.string().meta({ description: 'label of the transaction' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
