import { Hono } from 'hono'
import {
  getApiKeysHandler,
  postApiKeysHandler,
  deleteApiKeysApiKeyIDHandler,
  patchApiKeysApiKeyIDHandler,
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
  .delete(
    '/api-keys/:apiKeyID',
    deleteApiKeysApiKeyIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api-keys/:apiKeyID',
    patchApiKeysApiKeyIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
