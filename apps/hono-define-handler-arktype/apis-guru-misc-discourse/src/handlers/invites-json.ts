import { Hono } from 'hono'
import { postInvitesJsonHandler } from '../routes'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  postInvitesJsonHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
