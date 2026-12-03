import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  tbValidator(
    'query',
    Type.Object({
      hero_id: Type.String(),
      bracket: Type.Optional(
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
      role: Type.Optional(Type.Union([Type.Literal('core'), Type.Literal('support')])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
