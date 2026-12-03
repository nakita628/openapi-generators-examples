import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RatingChangeEnumSchema } from '../components'

export const analystRatingsHandler = new Hono()
  .get(
    '/analyst_ratings/light',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        rating_change: RatingChangeEnumSchema.exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
        country: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyst_ratings/us_equities',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        rating_change: RatingChangeEnumSchema.exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
