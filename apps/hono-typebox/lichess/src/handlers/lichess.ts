import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { VariantKeySchema, SpeedSchema } from '../components'

export const lichessHandler = new Hono().get(
  '/lichess',
  tbValidator(
    'query',
    Type.Object({
      variant: Type.Optional(Type.Intersect([VariantKeySchema], { default: 'standard' })),
      fen: Type.Optional(Type.String()),
      play: Type.Optional(Type.String({ default: '' })),
      speeds: Type.Optional(Type.Array(SpeedSchema)),
      ratings: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal(0),
            Type.Literal(1000),
            Type.Literal(1200),
            Type.Literal(1400),
            Type.Literal(1600),
            Type.Literal(1800),
            Type.Literal(2000),
            Type.Literal(2200),
            Type.Literal(2500),
          ]),
        ),
      ),
      since: Type.Optional(Type.String({ default: '1952-01' })),
      until: Type.Optional(Type.String({ default: '3000-12' })),
      moves: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      topGames: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 4,
            () => 'must be <= 4',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      recentGames: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 4,
            () => 'must be <= 4',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      history: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
