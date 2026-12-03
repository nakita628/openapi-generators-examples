import { Hono } from 'hono'

export const resendEmailConfirmationHandler = new Hono().post(
  '/resend-email-confirmation',
  (c) => { throw new Error('Not implemented') },
)
