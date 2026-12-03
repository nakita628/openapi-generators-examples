import { Hono } from 'hono'
import { postAccount1PushuriHandler, postAccount2VerifyHandler } from '../routes'

export const accountHandler = new Hono()
  .post(
    '/account/1/pushuri',
    postAccount1PushuriHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/2/verify',
    postAccount2VerifyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
