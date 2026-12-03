import { Hono } from 'hono'
import { putInvitationHandler, postInvitationRemovalHandler } from '../routes'

export const invitationHandler = new Hono()
  .put(
    '/invitation',
    putInvitationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invitation/removal',
    postInvitationRemovalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
