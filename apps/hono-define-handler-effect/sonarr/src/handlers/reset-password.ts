import { Hono } from 'hono'
import { postResetPasswordRequestHandler, postResetPasswordHandler } from '../routes'

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password/request',
    postResetPasswordRequestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reset-password',
    postResetPasswordHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
