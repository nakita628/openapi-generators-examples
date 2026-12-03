import { Hono } from 'hono'
import { getVerifyHandler, postVerifyHandler } from '../routes'

export const verifyHandler = new Hono()
  .get(
    '/verify',
    getVerifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verify',
    postVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
