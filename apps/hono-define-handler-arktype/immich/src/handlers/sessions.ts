import { Hono } from 'hono'
import {
  getSessionsHandler,
  postSessionsHandler,
  deleteSessionsHandler,
  putSessionsIdHandler,
  deleteSessionsIdHandler,
  postSessionsIdLockHandler,
} from '../routes'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    getSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions',
    postSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sessions',
    deleteSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sessions/:id',
    putSessionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sessions/:id',
    deleteSessionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions/:id/lock',
    postSessionsIdLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
