import { Hono } from 'hono'
import { getApiKeysHandler, postApiKeysHandler, deleteApiKeysKeyIdHandler } from '../routes'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    getApiKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api_keys',
    postApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api_keys/:key_id',
    deleteApiKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
