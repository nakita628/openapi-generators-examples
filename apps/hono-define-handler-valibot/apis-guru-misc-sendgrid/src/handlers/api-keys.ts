import { Hono } from 'hono'
import {
  getApiKeysHandler,
  postApiKeysHandler,
  getApiKeysApiKeyIdHandler,
  putApiKeysApiKeyIdHandler,
  deleteApiKeysApiKeyIdHandler,
  patchApiKeysApiKeyIdHandler,
} from '../routes'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    getApiKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api_keys',
    postApiKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_keys/:api_key_id',
    getApiKeysApiKeyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api_keys/:api_key_id',
    putApiKeysApiKeyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api_keys/:api_key_id',
    deleteApiKeysApiKeyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api_keys/:api_key_id',
    patchApiKeysApiKeyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
