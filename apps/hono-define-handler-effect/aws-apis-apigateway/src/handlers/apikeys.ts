import { Hono } from 'hono'
import {
  getApikeysHandler,
  postApikeysHandler,
  getApikeysApiKeyHandler,
  deleteApikeysApiKeyHandler,
  patchApikeysApiKeyHandler,
} from '../routes'

export const apikeysHandler = new Hono()
  .get(
    '/apikeys',
    getApikeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apikeys',
    postApikeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apikeys/:api_Key',
    getApikeysApiKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apikeys/:api_Key',
    deleteApikeysApiKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apikeys/:api_Key',
    patchApikeysApiKeyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
