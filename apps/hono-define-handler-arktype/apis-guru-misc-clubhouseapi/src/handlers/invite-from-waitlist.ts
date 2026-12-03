import { Hono } from 'hono'
import { postInviteFromWaitlistHandler } from '../routes'

export const inviteFromWaitlistHandler = new Hono().post(
  '/invite_from_waitlist',
  postInviteFromWaitlistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
