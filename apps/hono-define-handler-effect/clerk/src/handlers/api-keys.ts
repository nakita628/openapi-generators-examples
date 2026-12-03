import { Hono } from 'hono'
import {
  getApiKeysHandler,
  postApiKeysHandler,
  getApiKeysApiKeyIDHandler,
  deleteApiKeysApiKeyIDHandler,
  patchApiKeysApiKeyIDHandler,
  getApiKeysApiKeyIDSecretHandler,
  postApiKeysApiKeyIDRevokeHandler,
  postApiKeysVerifyHandler,
} from '../routes'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    getApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api_keys',
    postApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_keys/:apiKeyID',
    getApiKeysApiKeyIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api_keys/:apiKeyID',
    deleteApiKeysApiKeyIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api_keys/:apiKeyID',
    patchApiKeysApiKeyIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    getApiKeysApiKeyIDSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    postApiKeysApiKeyIDRevokeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api_keys/verify',
    postApiKeysVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
