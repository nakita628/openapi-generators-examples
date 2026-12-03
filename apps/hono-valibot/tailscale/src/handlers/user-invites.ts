import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    sValidator('param', v.object({ userInviteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-invites/:userInviteId',
    sValidator('param', v.object({ userInviteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-invites/:userInviteId/resend',
    sValidator('param', v.object({ userInviteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
