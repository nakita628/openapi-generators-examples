import { Hono } from 'hono'
import {
  getApiKeysHandler,
  postApiKeysHandler,
  getApiKeysIdHandler,
  deleteApiKeysIdHandler,
  patchApiKeysIdHandler,
} from '../routes'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    getApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api_keys',
    postApiKeysHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_keys/:id',
    getApiKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api_keys/:id',
    deleteApiKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api_keys/:id',
    patchApiKeysIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
