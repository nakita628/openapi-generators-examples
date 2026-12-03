import { Hono } from 'hono'
import { postAccountHandler, postAccountShardsHandler, postAccountVerifyHandler } from '../routes'

export const accountHandler = new Hono()
  .post(
    '/account',
    postAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/shards',
    postAccountShardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/verify',
    postAccountVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
