import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    tbValidator(
      'query',
      Type.Object({
        year: Type.Optional(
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
        nflTeam: Type.Optional(Type.String()),
        college: Type.Optional(Type.String()),
        conference: Type.Optional(Type.String()),
        position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/draft/positions', (c) => { throw new Error('Not implemented') })
  .get('/draft/teams', (c) => { throw new Error('Not implemented') })
