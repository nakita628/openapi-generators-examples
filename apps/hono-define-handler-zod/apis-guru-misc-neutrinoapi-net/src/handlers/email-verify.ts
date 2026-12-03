import { Hono } from 'hono'
import { getEmailVerifyHandler } from '../routes'

export const emailVerifyHandler = new Hono().get(
  '/email-verify',
  getEmailVerifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
