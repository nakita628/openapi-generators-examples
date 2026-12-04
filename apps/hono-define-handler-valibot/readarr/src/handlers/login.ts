import { Hono } from 'hono'
import { getLoginHandler, postLoginHandler } from '../routes'

export const loginHandler = new Hono()
  .get(
    '/login',
    getLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/login',
    postLoginHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
