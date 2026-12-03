import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const referenceDataHandler = new Hono().get(
  '/reference-data/recommended-locations',
  tbValidator(
    'query',
    Type.Object({
      cityCodes: Type.String(),
      travelerCountryCode: Type.Optional(
        Type.String({ minLength: 2, maxLength: 2, default: 'FR' }),
      ),
      destinationCountryCodes: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
