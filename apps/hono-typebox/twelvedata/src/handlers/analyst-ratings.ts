import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RatingChangeEnumSchema } from '../components'

export const analystRatingsHandler = new Hono()
  .get(
    '/analyst_ratings/light',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        exchange: Type.Optional(Type.String()),
        mic_code: Type.Optional(Type.String()),
        rating_change: Type.Optional(RatingChangeEnumSchema),
        outputsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        country: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyst_ratings/us_equities',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        exchange: Type.Optional(Type.String()),
        mic_code: Type.Optional(Type.String()),
        rating_change: Type.Optional(RatingChangeEnumSchema),
        outputsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
