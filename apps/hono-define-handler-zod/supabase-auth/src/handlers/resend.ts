import { Hono } from 'hono'
import { postResendHandler } from '../routes'

export const resendHandler = new Hono().post(
  '/resend',
  postResendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
