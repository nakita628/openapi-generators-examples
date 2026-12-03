import { Hono } from 'hono'
import { getCheckTokenHandler, postCheckTokenHandler } from '../routes'

export const checkTokenHandler = new Hono()
  .get(
    '/checkToken',
    getCheckTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/checkToken',
    postCheckTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
