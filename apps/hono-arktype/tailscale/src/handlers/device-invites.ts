import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deviceInvitesHandler = new Hono()
  .get(
    '/device-invites/:deviceInviteId',
    sValidator('param', type({ deviceInviteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device-invites/:deviceInviteId',
    sValidator('param', type({ deviceInviteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/:deviceInviteId/resend',
    sValidator('param', type({ deviceInviteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/-/accept',
    sValidator(
      'json',
      type({
        invite: type('string').describe(
          'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
