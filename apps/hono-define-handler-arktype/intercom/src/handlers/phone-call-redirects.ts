import { Hono } from 'hono'
import { postPhoneCallRedirectsHandler } from '../routes'

export const phoneCallRedirectsHandler = new Hono().post(
  '/phone_call_redirects',
  postPhoneCallRedirectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
