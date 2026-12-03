import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const analyticsHandler = new Hono().get(
  '/analytics/itinerary-price-metrics',
  tbValidator(
    'query',
    Type.Object({
      originIataCode: Type.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3 }),
      destinationIataCode: Type.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3 }),
      departureDate: Type.String(),
      currencyCode: Type.Optional(
        Type.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3, default: 'EUR' }),
      ),
      oneWay: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
