import { Hono } from 'hono'
import { postOtpHandler } from '../routes'

export const otpHandler = new Hono().post(
  '/otp',
  postOtpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
