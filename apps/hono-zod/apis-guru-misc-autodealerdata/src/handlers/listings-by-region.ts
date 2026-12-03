import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listingsByRegionHandler = new Hono().get(
  '/listingsByRegion',
  sValidator(
    'query',
    z.object({
      jwt: z.string(),
      regionName: z.string(),
      modelName: z.string(),
      daysBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      newCars: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
