import { Hono } from 'hono'
import { getSessionHandler, postSessionHandler, deleteSessionHandler } from '../routes'

export const sessionHandler = new Hono()
  .get(
    '/session',
    getSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/session',
    postSessionHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/session',
    deleteSessionHandler(async (c) => { throw new Error('Not implemented') }),
  )
