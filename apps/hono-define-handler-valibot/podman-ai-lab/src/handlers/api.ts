import { Hono } from 'hono'
import {
  getApiVersionHandler,
  getApiTagsHandler,
  postApiPullHandler,
  postApiShowHandler,
  postApiGenerateHandler,
  postApiChatHandler,
  getApiPsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/version',
    getApiVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags',
    getApiTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pull',
    postApiPullHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/show',
    postApiShowHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/generate',
    postApiGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/chat',
    postApiChatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ps',
    getApiPsHandler(async (c) => { throw new Error('Not implemented') }),
  )
