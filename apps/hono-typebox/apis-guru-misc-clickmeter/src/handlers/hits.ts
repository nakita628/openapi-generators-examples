import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const hitsHandler = new Hono().get(
  '/hits',
  tbValidator(
    'query',
    Type.Object({
      timeframe: Type.Union([
        Type.Literal('yesterday'),
        Type.Literal('last7'),
        Type.Literal('last30'),
        Type.Literal('lastmonth'),
        Type.Literal('currentmonth'),
        Type.Literal('previousmonth'),
        Type.Literal('last90'),
        Type.Literal('last120'),
        Type.Literal('last180'),
        Type.Literal('custom'),
      ]),
      limit: Type.Optional(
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
      offset: Type.Optional(Type.String()),
      fromDay: Type.Optional(Type.String()),
      toDay: Type.Optional(Type.String()),
      filter: Type.Optional(
        Type.Union([
          Type.Literal('spiders'),
          Type.Literal('uniques'),
          Type.Literal('nonuniques'),
          Type.Literal('conversions'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
