import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersResendInviteHandler = new Hono().post(
  '/users.resendInvite',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Identifier for the invited user.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
