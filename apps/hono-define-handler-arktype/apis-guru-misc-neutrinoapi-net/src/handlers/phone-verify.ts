import { Hono } from 'hono'
import { postPhoneVerifyHandler } from '../routes'

export const phoneVerifyHandler = new Hono().post(
  '/phone-verify',
  postPhoneVerifyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
