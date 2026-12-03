import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const splitsCalendarHandler = new Hono().get(
  '/splits_calendar',
  tbValidator(
    'query',
    Type.Object({
      symbol: Type.Optional(Type.String()),
      figi: Type.Optional(Type.String()),
      isin: Type.Optional(Type.String()),
      cusip: Type.Optional(Type.String()),
      exchange: Type.Optional(Type.String()),
      mic_code: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
      start_date: Type.Optional(Type.String()),
      end_date: Type.Optional(Type.String()),
      outputsize: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      page: Type.Optional(Type.String({ default: '1' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
