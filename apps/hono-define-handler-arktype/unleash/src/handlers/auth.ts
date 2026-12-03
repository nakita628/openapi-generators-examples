import { Hono } from 'hono'
import {
  postAuthSimpleLoginHandler,
  getAuthResetValidateHandler,
  postAuthResetPasswordHandler,
  postAuthResetValidatePasswordHandler,
  postAuthResetPasswordEmailHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/simple/login',
    postAuthSimpleLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/reset/validate',
    getAuthResetValidateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/reset/password',
    postAuthResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/reset/validate-password',
    postAuthResetValidatePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/reset/password-email',
    postAuthResetPasswordEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
