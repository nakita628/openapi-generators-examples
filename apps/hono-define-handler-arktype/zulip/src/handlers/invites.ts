import { Hono } from 'hono'
import {
  getInvitesHandler,
  postInvitesHandler,
  postInvitesMultiuseHandler,
  deleteInvitesInviteIdHandler,
  deleteInvitesMultiuseInviteIdHandler,
  postInvitesInviteIdResendHandler,
} from '../routes'

export const invitesHandler = new Hono()
  .get(
    '/invites',
    getInvitesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invites',
    postInvitesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invites/multiuse',
    postInvitesMultiuseHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invites/:invite_id',
    deleteInvitesInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invites/multiuse/:invite_id',
    deleteInvitesMultiuseInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invites/:invite_id/resend',
    postInvitesInviteIdResendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
