import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const similarSalePriceHandler = new Hono().get(
  '/similarSalePrice',
  sValidator(
    'query',
    z.object({
      jwt: z.string(),
      vin: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      daysBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(45)
        .exactOptional(),
      sameYear: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
