import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersResendInviteHandler = new Hono().post(
  '/users.resendInvite',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Identifier for the invited user.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
