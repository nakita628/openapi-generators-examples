import { Hono } from 'hono'
import {
  postAuthSessionsHandler,
  deleteAuthSessionsSessionIdHandler,
  getAuthProvidersHandler,
  getAuthOauth2ProviderRedirectHandler,
  getAuthOauth2ProviderCallbackHandler,
  postAuthOauth2TokenHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/sessions',
    postAuthSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/sessions/:sessionId',
    deleteAuthSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/providers',
    getAuthProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/oauth2/:provider/redirect',
    getAuthOauth2ProviderRedirectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/oauth2/:provider/callback',
    getAuthOauth2ProviderCallbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/oauth2/token',
    postAuthOauth2TokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
