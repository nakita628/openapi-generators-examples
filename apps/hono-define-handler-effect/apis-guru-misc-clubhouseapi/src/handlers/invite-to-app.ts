import { Hono } from 'hono'
import { postInviteToAppHandler } from '../routes'

export const inviteToAppHandler = new Hono().post(
  '/invite_to_app',
  postInviteToAppHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
