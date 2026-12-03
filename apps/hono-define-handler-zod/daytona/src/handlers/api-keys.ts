import { Hono } from 'hono'
import {
  getApiKeysHandler,
  postApiKeysHandler,
  getApiKeysCurrentHandler,
  getApiKeysNameHandler,
  deleteApiKeysNameHandler,
  deleteApiKeysUserIdNameHandler,
} from '../routes'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    getApiKeysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api-keys',
    postApiKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api-keys/current',
    getApiKeysCurrentHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api-keys/:name',
    getApiKeysNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api-keys/:name',
    deleteApiKeysNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api-keys/:userId/:name',
    deleteApiKeysUserIdNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
