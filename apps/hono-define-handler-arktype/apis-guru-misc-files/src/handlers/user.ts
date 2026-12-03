import { Hono } from 'hono'
import {
  patchUserHandler,
  getUserApiKeysHandler,
  postUserApiKeysHandler,
  getUserGroupsHandler,
  getUserPublicKeysHandler,
  postUserPublicKeysHandler,
} from '../routes'

export const userHandler = new Hono()
  .patch(
    '/user',
    patchUserHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/api_keys',
    getUserApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/api_keys',
    postUserApiKeysHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/groups',
    getUserGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/public_keys',
    getUserPublicKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/public_keys',
    postUserPublicKeysHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
