import { Hono } from 'hono'
import {
  postAuthHandler,
  getAuthApiKeyHandler,
  postAuthApiKeyHandler,
  getAuthApiKeyInboxInboxIdHandler,
  postAuthApiKeyInboxInboxIdHandler,
  getAuthApiKeyKeyHandler,
  deleteAuthApiKeyKeyHandler,
  patchAuthApiKeyKeyHandler,
  postAuthEphemeralHandler,
  postAuthGetJWTHandler,
  postAuthResetPasswordHandler,
  postAuthTokenHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth',
    postAuthHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/api-key',
    getAuthApiKeyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/api-key',
    postAuthApiKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/api-key/inbox/:inbox_id',
    getAuthApiKeyInboxInboxIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/api-key/inbox/:inbox_id',
    postAuthApiKeyInboxInboxIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/api-key/:key',
    getAuthApiKeyKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/api-key/:key',
    deleteAuthApiKeyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/auth/api-key/:key',
    patchAuthApiKeyKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/ephemeral',
    postAuthEphemeralHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/get_JWT',
    postAuthGetJWTHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/reset_password',
    postAuthResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/token',
    postAuthTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
