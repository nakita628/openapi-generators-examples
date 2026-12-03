import { Hono } from 'hono'
import { getCreateSessionHandler, postCreateSessionHandler } from '../routes'

export const createSessionHandler = new Hono()
  .get(
    '/createSession',
    getCreateSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createSession',
    postCreateSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
