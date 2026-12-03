import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const playsHandler = new Hono().get(
  '/plays',
  tbValidator(
    'query',
    Type.Object({
      seasonType: Type.Optional(Type.String({ default: 'regular' })),
      year: Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 2001,
          () => 'must be >= 2001',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      week: Codec(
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
      team: Type.Optional(Type.String()),
      offense: Type.Optional(Type.String()),
      defense: Type.Optional(Type.String()),
      conference: Type.Optional(Type.String()),
      offenseConference: Type.Optional(Type.String()),
      defenseConference: Type.Optional(Type.String()),
      playType: Type.Optional(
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
      classification: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
