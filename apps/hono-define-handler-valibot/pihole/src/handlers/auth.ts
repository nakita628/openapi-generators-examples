import { Hono } from 'hono'
import {
  getAuthHandler,
  postAuthHandler,
  deleteAuthHandler,
  deleteAuthSessionIdHandler,
  getAuthSessionsHandler,
  getAuthTotpHandler,
  getAuthAppHandler,
} from '../routes'

export const authHandler = new Hono()
  .get(
    '/auth',
    getAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth',
    postAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth',
    deleteAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/session/:id',
    deleteAuthSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/sessions',
    getAuthSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/totp',
    getAuthTotpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/app',
    getAuthAppHandler(async (c) => { throw new Error('Not implemented') }),
  )
