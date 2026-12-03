import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InviteSchema } from '../components'

export const usersInviteHandler = new Hono().post(
  '/users.invite',
  sValidator(
    'json',
    z.object({
      invites: z.array(InviteSchema),
      suppressEmail: z
        .boolean()
        .meta({
          description:
            'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
