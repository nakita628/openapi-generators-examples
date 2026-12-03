import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rankingsHandler = new Hono().get(
  '/rankings',
  tbValidator(
    'query',
    Type.Object({
      year: Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1936,
          () => 'must be >= 1936',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      week: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 16,
            () => 'must be <= 16',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      seasonType: Type.Optional(Type.String({ default: 'regular' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
