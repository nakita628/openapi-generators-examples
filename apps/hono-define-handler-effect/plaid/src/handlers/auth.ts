import { Hono } from 'hono'
import { postAuthGetHandler, postAuthVerifyHandler } from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/get',
    postAuthGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/verify',
    postAuthVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
