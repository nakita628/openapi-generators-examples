import { Hono } from 'hono'
import { postResetPasswordHandler, deleteResetPasswordHandler } from '../routes'

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password',
    postResetPasswordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reset-password',
    deleteResetPasswordHandler(async (c) => { throw new Error('Not implemented') }),
  )
