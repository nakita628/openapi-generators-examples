import { Hono } from 'hono'
import { postResendWebhookHandler } from '../routes'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  postResendWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
