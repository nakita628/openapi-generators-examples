import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/extensions',
    tbValidator(
      'query',
      Type.Object({
        extension_id: Type.Optional(Type.String()),
        type: Type.Optional(Type.Literal('overview_v2')),
        started_at: Type.Optional(Type.String({ format: 'date-time' })),
        ended_at: Type.Optional(Type.String({ format: 'date-time' })),
        first: Type.Optional(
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/games',
    tbValidator(
      'query',
      Type.Object({
        game_id: Type.Optional(Type.String()),
        type: Type.Optional(Type.Literal('overview_v2')),
        started_at: Type.Optional(Type.String({ format: 'date-time' })),
        ended_at: Type.Optional(Type.String({ format: 'date-time' })),
        first: Type.Optional(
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
