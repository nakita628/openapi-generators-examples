import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const geoHandler = new Hono().get(
  '/geo/stats',
  tbValidator(
    'query',
    Type.Object({
      country: Type.Optional(Type.Union([Type.Literal('US'), Type.Literal('CA')])),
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
      offset: Type.Optional(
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
      aggregated_by: Type.Optional(
        Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
      ),
      start_date: Type.String(),
      end_date: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'on-behalf-of': Type.Optional(
        Type.String({
          default:
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
