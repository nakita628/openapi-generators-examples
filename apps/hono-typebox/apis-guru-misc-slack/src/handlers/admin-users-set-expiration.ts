import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const adminUsersSetExpirationHandler = new Hono().post(
  '/admin.users.setExpiration',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      expiration_ts: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      team_id: Type.String({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Type.String({ description: 'The ID of the user to set an expiration for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
