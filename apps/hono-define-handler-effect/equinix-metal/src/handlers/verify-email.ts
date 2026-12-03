import { Hono } from 'hono'
import { putVerifyEmailHandler, postVerifyEmailHandler } from '../routes'

export const verifyEmailHandler = new Hono()
  .put(
    '/verify-email',
    putVerifyEmailHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verify-email',
    postVerifyEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
