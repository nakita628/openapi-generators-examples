import { Hono } from 'hono'
import { postInvitesHandler, getInvitesInviteIdHandler } from '../routes'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    postInvitesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invites/:invite_id',
    getInvitesInviteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
