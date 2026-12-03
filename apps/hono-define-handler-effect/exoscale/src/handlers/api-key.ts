import { Hono } from 'hono'
import {
  getApiKeyHandler,
  postApiKeyHandler,
  getApiKeyIdHandler,
  deleteApiKeyIdHandler,
} from '../routes'

export const apiKeyHandler = new Hono()
  .get(
    '/api-key',
    getApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api-key',
    postApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api-key/:id',
    getApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api-key/:id',
    deleteApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
