import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const referenceDataHandler = new Hono().get(
  '/reference-data/recommended-locations',
  sValidator(
    'query',
    type({
      cityCodes: 'string',
      'travelerCountryCode?': type('string').narrow(
        (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
      ),
      'destinationCountryCodes?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
