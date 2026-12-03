import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersResendInviteHandler = new Hono().post(
  '/users.resendInvite',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Identifier for the invited user.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
