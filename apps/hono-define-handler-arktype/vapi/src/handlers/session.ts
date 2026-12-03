import { Hono } from 'hono'
import {
  getSessionHandler,
  postSessionHandler,
  getSessionIdHandler,
  deleteSessionIdHandler,
  patchSessionIdHandler,
} from '../routes'

export const sessionHandler = new Hono()
  .get(
    '/session',
    getSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/session',
    postSessionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/session/:id',
    getSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/session/:id',
    deleteSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/session/:id',
    patchSessionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
