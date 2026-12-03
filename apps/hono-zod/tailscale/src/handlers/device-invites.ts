import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deviceInvitesHandler = new Hono()
  .get(
    '/device-invites/:deviceInviteId',
    sValidator('param', z.object({ deviceInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device-invites/:deviceInviteId',
    sValidator('param', z.object({ deviceInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/:deviceInviteId/resend',
    sValidator('param', z.object({ deviceInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/-/accept',
    sValidator(
      'json',
      z.object({
        invite: z
          .string()
          .meta({
            description:
              'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
            examples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
