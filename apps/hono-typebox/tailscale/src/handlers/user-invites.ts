import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    tbValidator('param', Type.Object({ userInviteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-invites/:userInviteId',
    tbValidator('param', Type.Object({ userInviteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-invites/:userInviteId/resend',
    tbValidator('param', Type.Object({ userInviteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
