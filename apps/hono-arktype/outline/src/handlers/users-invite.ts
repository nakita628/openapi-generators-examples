import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InviteSchema } from '../components'

export const usersInviteHandler = new Hono().post(
  '/users.invite',
  sValidator(
    'json',
    type({
      invites: type(InviteSchema).array(),
      'suppressEmail?': type('boolean').describe(
        'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
