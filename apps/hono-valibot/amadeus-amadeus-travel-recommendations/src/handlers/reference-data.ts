import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const referenceDataHandler = new Hono().get(
  '/reference-data/recommended-locations',
  sValidator(
    'query',
    v.object({
      cityCodes: v.string(),
      travelerCountryCode: v.optional(v.pipe(v.string(), v.codePoints(2)), 'FR'),
      destinationCountryCodes: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
