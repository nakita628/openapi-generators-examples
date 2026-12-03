import { Hono } from 'hono'
import { postSessionsHandler, deleteSessionsHandler } from '../routes'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    postSessionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sessions',
    deleteSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
