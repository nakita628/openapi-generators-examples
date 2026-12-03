import { Hono } from 'hono'
import { getApiKeyHandler, deleteApiKeyHandler, patchApiKeyHandler } from '../routes'

export const apiKeyHandler = new Hono()
  .get(
    '/api_key',
    getApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api_key',
    deleteApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api_key',
    patchApiKeyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
