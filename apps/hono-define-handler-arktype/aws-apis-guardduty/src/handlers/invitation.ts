import { Hono } from 'hono'
import {
  postInvitationDeclineHandler,
  postInvitationDeleteHandler,
  getInvitationCountHandler,
  getInvitationHandler,
} from '../routes'

export const invitationHandler = new Hono()
  .post(
    '/invitation/decline',
    postInvitationDeclineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invitation/delete',
    postInvitationDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invitation/count',
    getInvitationCountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invitation',
    getInvitationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
