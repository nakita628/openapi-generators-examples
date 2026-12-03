import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const listsFormatHandler = new Hono().get(
  '/lists.:format',
  tbValidator(
    'param',
    Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      list: Type.Optional(Type.String()),
      'weeks-on-list': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'bestsellers-date': Type.Optional(Type.String({ format: 'date-time' })),
      date: Type.Optional(Type.String()),
      isbn: Type.Optional(Type.String()),
      'published-date': Type.Optional(Type.String()),
      rank: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'rank-last-week': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      offset: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 20) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 20),
                    Math.abs(remainder + 20),
                  ) < 1e-10)(number % 20))(Number(value)),
            () => 'must be multiple of 20',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'sort-order': Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
