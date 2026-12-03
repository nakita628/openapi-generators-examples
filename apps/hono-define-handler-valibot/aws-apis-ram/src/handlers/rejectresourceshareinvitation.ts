import { Hono } from 'hono'
import { postRejectresourceshareinvitationHandler } from '../routes'

export const rejectresourceshareinvitationHandler = new Hono().post(
  '/rejectresourceshareinvitation',
  postRejectresourceshareinvitationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
