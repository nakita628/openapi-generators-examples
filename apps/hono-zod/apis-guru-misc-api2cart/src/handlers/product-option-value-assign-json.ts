import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productOptionValueAssignJsonHandler = new Hono().post(
  '/product.option.value.assign.json',
  sValidator(
    'query',
    z.object({
      product_option_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      option_value_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
