import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const adminUsersSessionInvalidateHandler = new Hono().post(
  '/admin.users.session.invalidate',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      session_id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      team_id: Type.String({ description: 'ID of the team that the session belongs to' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
