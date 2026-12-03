import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pressReleasesHandler = new Hono().get(
  '/press_releases',
  tbValidator(
    'query',
    Type.Object({
      symbol: Type.Optional(Type.String()),
      figi: Type.Optional(Type.String()),
      isin: Type.Optional(Type.String()),
      cusip: Type.Optional(Type.String()),
      exchange: Type.Optional(Type.String()),
      mic_code: Type.Optional(Type.String()),
      start_date: Type.Optional(Type.String()),
      end_date: Type.Optional(Type.String()),
      timezone: Type.Optional(Type.String()),
      language: Type.Optional(Type.String()),
      outputsize: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
