import { Hono } from 'hono'
import { postInvitationVendorsHandler } from '../routes'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  postInvitationVendorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
