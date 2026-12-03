import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deviceInvitesHandler = new Hono()
  .get(
    '/device-invites/:deviceInviteId',
    tbValidator('param', Type.Object({ deviceInviteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device-invites/:deviceInviteId',
    tbValidator('param', Type.Object({ deviceInviteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/:deviceInviteId/resend',
    tbValidator('param', Type.Object({ deviceInviteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/-/accept',
    tbValidator(
      'json',
      Type.Object({
        invite: Type.String({
          description:
            'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
          examples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
