import { Hono } from 'hono'
import {
  postAuthIndieauthHandler,
  getAuthIndieauthCallbackHandler,
  getAuthProviderIndieauthHandler,
  postAuthProviderIndieauthHandler,
  postAuthFediverseHandler,
  postAuthFediverseVerifyHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/indieauth',
    postAuthIndieauthHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/indieauth/callback',
    getAuthIndieauthCallbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/provider/indieauth',
    getAuthProviderIndieauthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/provider/indieauth',
    postAuthProviderIndieauthHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/fediverse',
    postAuthFediverseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/fediverse/verify',
    postAuthFediverseVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
