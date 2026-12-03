import { Hono } from 'hono'
import {
  getAuthGrantsHandler,
  deleteAuthGrantsIdHandler,
  postAuthLogoutHandler,
  postAuthLoginHandler,
  postAuthSetupHandler,
  postAuthPasswordHandler,
} from '../routes'

export const authHandler = new Hono()
  .get(
    '/auth/grants',
    getAuthGrantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/grants/:id',
    deleteAuthGrantsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/logout',
    postAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/login',
    postAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/setup',
    postAuthSetupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/password',
    postAuthPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
