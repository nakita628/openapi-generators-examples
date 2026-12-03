import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const mastersHandler = new Hono()
  .get(
    '/masters',
    tbValidator(
      'query',
      Type.Object({
        fen: Type.Optional(Type.String()),
        play: Type.Optional(Type.String({ default: '' })),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 15,
              () => 'must be <= 15',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masters/pgn/:gameId',
    tbValidator('param', Type.Object({ gameId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
