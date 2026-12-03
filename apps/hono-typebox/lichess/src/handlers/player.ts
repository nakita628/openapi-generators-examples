import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { VariantKeySchema, SpeedSchema } from '../components'

export const playerHandler = new Hono().get(
  '/player',
  tbValidator(
    'query',
    Type.Object({
      player: Type.String(),
      color: Type.Union([Type.Literal('white'), Type.Literal('black')]),
      variant: Type.Optional(Type.Intersect([VariantKeySchema], { default: 'standard' })),
      fen: Type.Optional(Type.String()),
      play: Type.Optional(Type.String({ default: '' })),
      speeds: Type.Optional(Type.Array(SpeedSchema)),
      modes: Type.Optional(Type.Array(Type.Union([Type.Literal('casual'), Type.Literal('rated')]))),
      since: Type.Optional(Type.String({ default: '1952-01' })),
      until: Type.Optional(Type.String({ default: '3000-12' })),
      moves: Type.Optional(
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
      recentGames: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 8,
            () => 'must be <= 8',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
