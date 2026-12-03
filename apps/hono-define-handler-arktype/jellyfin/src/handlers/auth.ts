import { Hono } from 'hono'
import {
  getAuthKeysHandler,
  postAuthKeysHandler,
  deleteAuthKeysKeyHandler,
  getAuthPasswordResetProvidersHandler,
  getAuthProvidersHandler,
} from '../routes'

export const authHandler = new Hono()
  .get(
    '/Auth/Keys',
    getAuthKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Auth/Keys',
    postAuthKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Auth/Keys/:key',
    deleteAuthKeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Auth/PasswordResetProviders',
    getAuthPasswordResetProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Auth/Providers',
    getAuthProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
