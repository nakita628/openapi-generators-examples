import { Hono } from 'hono'
import {
  getUserHandler,
  putUserHandler,
  getUserAccessTokensHandler,
  postUserLogoutHandler,
  postUserRegisterHandler,
  postUserSamlLoginHandler,
  deleteUserUnregisterHandler,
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
    '/user/accessTokens',
    getUserAccessTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/logout',
    postUserLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/register',
    postUserRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/samlLogin',
    postUserSamlLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/unregister',
    deleteUserUnregisterHandler(async (c) => { throw new Error('Not implemented') }),
  )
