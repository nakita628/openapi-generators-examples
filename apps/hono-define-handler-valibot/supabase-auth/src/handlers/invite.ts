import { Hono } from 'hono'
import { postInviteHandler } from '../routes'

export const inviteHandler = new Hono().post(
  '/invite',
  postInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
