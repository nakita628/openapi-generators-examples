import { Hono } from 'hono'
import { postAuthPollHandler, postAuthStartHandler, getAuthValidateHandler } from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/poll',
    postAuthPollHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/start',
    postAuthStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/validate',
    getAuthValidateHandler(async (c) => { throw new Error('Not implemented') }),
  )
