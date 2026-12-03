import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const adminTeamsListHandler = new Hono().get(
  '/admin.teams.list',
  tbValidator(
    'query',
    Type.Object({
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
      cursor: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
