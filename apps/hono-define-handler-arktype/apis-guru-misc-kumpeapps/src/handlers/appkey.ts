import { Hono } from 'hono'
import { putAppkeyHandler, postAppkeyHandler, patchAppkeyHandler } from '../routes'

export const appkeyHandler = new Hono()
  .put(
    '/appkey',
    putAppkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appkey',
    postAppkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/appkey',
    patchAppkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
