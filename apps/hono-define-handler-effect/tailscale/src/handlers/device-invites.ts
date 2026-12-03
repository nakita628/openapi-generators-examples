import { Hono } from 'hono'
import {
  getDeviceInvitesDeviceInviteIdHandler,
  deleteDeviceInvitesDeviceInviteIdHandler,
  postDeviceInvitesDeviceInviteIdResendHandler,
  postDeviceInvitesAcceptHandler,
} from '../routes'

export const deviceInvitesHandler = new Hono()
  .get(
    '/device-invites/:deviceInviteId',
    getDeviceInvitesDeviceInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/device-invites/:deviceInviteId',
    deleteDeviceInvitesDeviceInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device-invites/:deviceInviteId/resend',
    postDeviceInvitesDeviceInviteIdResendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device-invites/-/accept',
    postDeviceInvitesAcceptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
