import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productCurrencyListJsonHandler = new Hono().get(
  '/product.currency.list.json',
  sValidator(
    'query',
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      params: z.string().default('name,iso3,default,avail').exactOptional(),
      page_cursor: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
      default: z.stringbool().exactOptional(),
      avail: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
