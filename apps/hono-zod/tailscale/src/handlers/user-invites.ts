import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    sValidator('param', z.object({ userInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-invites/:userInviteId',
    sValidator('param', z.object({ userInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-invites/:userInviteId/resend',
    sValidator('param', z.object({ userInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
