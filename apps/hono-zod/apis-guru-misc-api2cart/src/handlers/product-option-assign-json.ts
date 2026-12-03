import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productOptionAssignJsonHandler = new Hono().post(
  '/product.option.assign.json',
  sValidator(
    'query',
    z.object({
      product_id: z.string(),
      option_id: z.string(),
      required: z.stringbool().default(false).exactOptional(),
      sort_order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      option_values: z.string().exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
