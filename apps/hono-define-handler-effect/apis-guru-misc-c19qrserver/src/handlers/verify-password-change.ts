import { Hono } from 'hono'
import { postVerifyPasswordChangeHandler } from '../routes'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  postVerifyPasswordChangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
