import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FormatEnumSchema } from '../components'

export const earningsCalendarHandler = new Hono().get(
  '/earnings_calendar',
  tbValidator(
    'query',
    Type.Object({
      exchange: Type.Optional(Type.String()),
      mic_code: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
      format: Type.Optional(FormatEnumSchema),
      delimiter: Type.Optional(Type.String({ default: ';' })),
      start_date: Type.Optional(Type.String()),
      end_date: Type.Optional(Type.String()),
      dp: Type.Optional(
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
