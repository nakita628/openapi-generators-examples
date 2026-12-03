import { Hono } from 'hono'
import { postSmsVerifyHandler } from '../routes'

export const smsVerifyHandler = new Hono().post(
  '/sms-verify',
  postSmsVerifyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
