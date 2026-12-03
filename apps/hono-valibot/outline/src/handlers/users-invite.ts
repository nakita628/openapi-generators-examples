import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InviteSchema } from '../components'

export const usersInviteHandler = new Hono().post(
  '/users.invite',
  sValidator(
    'json',
    v.object({
      invites: v.array(InviteSchema),
      suppressEmail: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
