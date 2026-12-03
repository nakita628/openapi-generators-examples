import { Hono } from 'hono'
import {
  putAuthenticationAppkeyHandler,
  postAuthenticationAppkeyHandler,
  patchAuthenticationAppkeyHandler,
  getAuthenticationAuthkeyHandler,
  putAuthenticationAuthkeyHandler,
  postAuthenticationAuthkeyHandler,
  patchAuthenticationAuthkeyHandler,
  getAuthenticationVerifyotpHandler,
} from '../routes'

export const authenticationHandler = new Hono()
  .put(
    '/authentication/appkey',
    putAuthenticationAppkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authentication/appkey',
    postAuthenticationAppkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authentication/appkey',
    patchAuthenticationAppkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authentication/authkey',
    getAuthenticationAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authentication/authkey',
    putAuthenticationAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authentication/authkey',
    postAuthenticationAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authentication/authkey',
    patchAuthenticationAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authentication/verifyotp',
    getAuthenticationVerifyotpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
