import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    sValidator('param', type({ userInviteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-invites/:userInviteId',
    sValidator('param', type({ userInviteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-invites/:userInviteId/resend',
    sValidator('param', type({ userInviteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
