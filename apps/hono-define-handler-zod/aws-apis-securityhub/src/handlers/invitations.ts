import { Hono } from 'hono'
import {
  postInvitationsDeclineHandler,
  postInvitationsDeleteHandler,
  getInvitationsCountHandler,
  getInvitationsHandler,
} from '../routes'

export const invitationsHandler = new Hono()
  .post(
    '/invitations/decline',
    postInvitationsDeclineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invitations/delete',
    postInvitationsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invitations/count',
    getInvitationsCountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invitations',
    getInvitationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
