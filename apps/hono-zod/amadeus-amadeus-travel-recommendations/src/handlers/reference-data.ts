import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const referenceDataHandler = new Hono().get(
  '/reference-data/recommended-locations',
  sValidator(
    'query',
    z.object({
      cityCodes: z.string(),
      travelerCountryCode: z.string().length(2).default('FR').exactOptional(),
      destinationCountryCodes: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
