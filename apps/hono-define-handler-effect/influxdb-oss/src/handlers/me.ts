import { Hono } from 'hono'
import { getMeHandler, putMePasswordHandler } from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/password',
    putMePasswordHandler(async (c, { header, cookie, json }) => { throw new Error('Not implemented') }),
  )
