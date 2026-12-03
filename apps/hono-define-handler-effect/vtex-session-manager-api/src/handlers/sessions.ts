import { Hono } from 'hono'
import { getSessionsHandler, postSessionsHandler, patchSessionsHandler } from '../routes'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    getSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions',
    postSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sessions',
    patchSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
