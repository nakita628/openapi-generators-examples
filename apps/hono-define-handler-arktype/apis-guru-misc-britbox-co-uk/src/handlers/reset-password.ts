import { Hono } from 'hono'
import { postResetPasswordHandler } from '../routes'

export const resetPasswordHandler = new Hono().post(
  '/reset-password',
  postResetPasswordHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
