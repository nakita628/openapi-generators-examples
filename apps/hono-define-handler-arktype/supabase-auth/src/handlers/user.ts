import { Hono } from 'hono'
import {
  getUserHandler,
  putUserHandler,
  getUserIdentitiesAuthorizeHandler,
  deleteUserIdentitiesIdentityIdHandler,
  getUserOauthGrantsHandler,
  deleteUserOauthGrantsHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user',
    putUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/identities/authorize',
    getUserIdentitiesAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/identities/:identityId',
    deleteUserIdentitiesIdentityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/oauth/grants',
    getUserOauthGrantsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/oauth/grants',
    deleteUserOauthGrantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
