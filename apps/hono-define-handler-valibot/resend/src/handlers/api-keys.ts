import { Hono } from 'hono'
import {
  getApiKeysHandler,
  postApiKeysHandler,
  deleteApiKeysApiKeyIdHandler,
  patchApiKeysApiKeyIdHandler,
} from '../routes'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    getApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api-keys',
    postApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api-keys/:api_key_id',
    deleteApiKeysApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api-keys/:api_key_id',
    patchApiKeysApiKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
