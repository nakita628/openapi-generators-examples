import { Hono } from 'hono'
import { getUserHandler, getUserCredentialsHandler, postUserCredentialsHandler } from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/credentials',
    getUserCredentialsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/credentials',
    postUserCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
