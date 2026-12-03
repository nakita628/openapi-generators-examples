import { Hono } from 'hono'
import {
  getApiKeyHandler,
  postApiKeyHandler,
  getApiKeyApiKeyIdHandler,
  putApiKeyApiKeyIdHandler,
  deleteApiKeyApiKeyIdHandler,
} from '../routes'

export const apiKeyHandler = new Hono()
  .get(
    '/api_key',
    getApiKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api_key',
    postApiKeyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_key/:api_key_id',
    getApiKeyApiKeyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api_key/:api_key_id',
    putApiKeyApiKeyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api_key/:api_key_id',
    deleteApiKeyApiKeyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
