import { Hono } from 'hono'
import { postMobileAuthorizationCodeHandler } from '../routes'

export const mobileHandler = new Hono().post(
  '/mobile/authorization-code',
  postMobileAuthorizationCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
