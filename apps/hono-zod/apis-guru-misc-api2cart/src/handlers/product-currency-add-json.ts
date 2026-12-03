import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productCurrencyAddJsonHandler = new Hono().post(
  '/product.currency.add.json',
  sValidator(
    'query',
    z.object({
      iso3: z.string(),
      rate: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      name: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
      symbol_left: z.string().exactOptional(),
      symbol_right: z.string().exactOptional(),
      default: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
