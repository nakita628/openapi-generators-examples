import { Hono } from 'hono'
import {
  getApikeysHandler,
  postApikeysHandler,
  getApikeysIdHandler,
  putApikeysIdHandler,
  deleteApikeysIdHandler,
} from '../routes'

export const apikeysHandler = new Hono()
  .get(
    '/apikeys',
    getApikeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apikeys',
    postApikeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apikeys/:id',
    getApikeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apikeys/:id',
    putApikeysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apikeys/:id',
    deleteApikeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
