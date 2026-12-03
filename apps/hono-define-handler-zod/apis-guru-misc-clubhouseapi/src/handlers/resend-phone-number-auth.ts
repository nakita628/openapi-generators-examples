import { Hono } from 'hono'
import { postResendPhoneNumberAuthHandler } from '../routes'

export const resendPhoneNumberAuthHandler = new Hono().post(
  '/resend_phone_number_auth',
  postResendPhoneNumberAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
