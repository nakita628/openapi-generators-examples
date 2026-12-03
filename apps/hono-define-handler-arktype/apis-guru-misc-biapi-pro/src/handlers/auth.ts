import { Hono } from 'hono'
import {
  postAuthInitHandler,
  postAuthJwtHandler,
  postAuthRenewHandler,
  postAuthTokenHandler,
  deleteAuthTokenHandler,
  postAuthTokenAccessHandler,
  getAuthTokenCodeHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/init',
    postAuthInitHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/jwt',
    postAuthJwtHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/renew',
    postAuthRenewHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/token',
    postAuthTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/token',
    deleteAuthTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/token/access',
    postAuthTokenAccessHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/token/code',
    getAuthTokenCodeHandler(async (c) => { throw new Error('Not implemented') }),
  )
