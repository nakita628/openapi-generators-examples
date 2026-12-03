import { Hono } from 'hono'
import {
  getUserInvitesUserInviteIdHandler,
  deleteUserInvitesUserInviteIdHandler,
  postUserInvitesUserInviteIdResendHandler,
} from '../routes'

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    getUserInvitesUserInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user-invites/:userInviteId',
    deleteUserInvitesUserInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user-invites/:userInviteId/resend',
    postUserInvitesUserInviteIdResendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
