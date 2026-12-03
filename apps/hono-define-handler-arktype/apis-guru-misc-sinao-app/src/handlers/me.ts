import { Hono } from 'hono'
import { getMeHandler, postMeHandler } from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me',
    postMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
