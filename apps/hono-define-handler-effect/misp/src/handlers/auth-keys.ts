import { Hono } from 'hono'
import {
  getAuthKeysHandler,
  postAuthKeysHandler,
  postAuthKeysAddUserIdHandler,
  getAuthKeysViewAuthKeyIdHandler,
  postAuthKeysEditAuthKeyIdHandler,
  deleteAuthKeysDeleteAuthKeyIdHandler,
} from '../routes'

export const authKeysHandler = new Hono()
  .get(
    '/auth_keys',
    getAuthKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth_keys',
    postAuthKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth_keys/add/:userId',
    postAuthKeysAddUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth_keys/view/:authKeyId',
    getAuthKeysViewAuthKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth_keys/edit/:authKeyId',
    postAuthKeysEditAuthKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth_keys/delete/:authKeyId',
    deleteAuthKeysDeleteAuthKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
