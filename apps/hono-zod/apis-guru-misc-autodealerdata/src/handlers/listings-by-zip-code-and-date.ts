import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listingsByZipCodeAndDateHandler = new Hono().get(
  '/listingsByZipCodeAndDate',
  sValidator(
    'query',
    z.object({
      jwt: z.string(),
      zipCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      newCars: z.stringbool().default(true).exactOptional(),
      modelName: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
