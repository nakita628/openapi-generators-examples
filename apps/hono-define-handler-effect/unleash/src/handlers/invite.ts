import { Hono } from 'hono'
import { getInviteTokenValidateHandler, postInviteTokenSignupHandler } from '../routes'

export const inviteHandler = new Hono()
  .get(
    '/invite/:token/validate',
    getInviteTokenValidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invite/:token/signup',
    postInviteTokenSignupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
