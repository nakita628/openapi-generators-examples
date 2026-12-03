import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator(
    'query',
    Type.Object({
      order: Type.Optional(
        Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
          examples: ['ascending'],
          default: 'descending',
        }),
      ),
      page_index: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      page_size: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      start_time: Type.Optional(
        Type.String({ examples: ['2020-01-01T14:00:00.000Z'], default: '1 week ago' }),
      ),
      end_time: Type.Optional(Type.String({ examples: ['2020-01-01T14:00:00.000Z'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
