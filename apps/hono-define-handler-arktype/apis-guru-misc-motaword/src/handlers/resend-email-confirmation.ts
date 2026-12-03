import { Hono } from 'hono'
import { postResendEmailConfirmationHandler } from '../routes'

export const resendEmailConfirmationHandler = new Hono().post(
  '/resend-email-confirmation',
  postResendEmailConfirmationHandler(async (c) => { throw new Error('Not implemented') }),
)
