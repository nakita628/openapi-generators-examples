import { Hono } from 'hono'
import {
  getApiKeysHandler,
  postApiKeysHandler,
  getApiKeysMeHandler,
  getApiKeysIdHandler,
  putApiKeysIdHandler,
  deleteApiKeysIdHandler,
  postApiKeysIdRotateHandler,
} from '../routes'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    getApiKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api-keys',
    postApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api-keys/me',
    getApiKeysMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api-keys/:id',
    getApiKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api-keys/:id',
    putApiKeysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api-keys/:id',
    deleteApiKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api-keys/:id/rotate',
    postApiKeysIdRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
