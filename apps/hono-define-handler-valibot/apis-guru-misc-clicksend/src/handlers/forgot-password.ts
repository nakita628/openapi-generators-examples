import { Hono } from 'hono'
import { putForgotPasswordHandler, putForgotPasswordVerifyHandler } from '../routes'

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    putForgotPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/forgot-password/verify',
    putForgotPasswordVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
