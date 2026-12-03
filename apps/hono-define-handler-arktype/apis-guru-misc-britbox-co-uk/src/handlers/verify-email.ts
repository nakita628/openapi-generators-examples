import { Hono } from 'hono'
import { postVerifyEmailHandler } from '../routes'

export const verifyEmailHandler = new Hono().post(
  '/verify-email',
  postVerifyEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
