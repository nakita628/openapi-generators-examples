import { Hono } from 'hono'
import {
  postApiGenerateHandler,
  postApiChatHandler,
  postApiEmbedHandler,
  getApiTagsHandler,
  getApiPsHandler,
  postApiShowHandler,
  postApiCreateHandler,
  postApiBlobsDigestHandler,
  headApiBlobsDigestHandler,
  postApiCopyHandler,
  postApiPullHandler,
  postApiPushHandler,
  deleteApiDeleteHandler,
  getApiVersionHandler,
  getApiUsageHandler,
  getApiBalanceHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/generate',
    postApiGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/chat',
    postApiChatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/embed',
    postApiEmbedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags',
    getApiTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ps',
    getApiPsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/show',
    postApiShowHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/create',
    postApiCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blobs/:digest',
    postApiBlobsDigestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/blobs/:digest',
    headApiBlobsDigestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/copy',
    postApiCopyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pull',
    postApiPullHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/push',
    postApiPushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/delete',
    deleteApiDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/version',
    getApiVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/usage',
    getApiUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/balance',
    getApiBalanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
