import { Hono } from 'hono'
import {
  getUploadTokensHandler,
  postUploadTokensHandler,
  getUploadTokensUploadTokenHandler,
  deleteUploadTokensUploadTokenHandler,
} from '../routes'

export const uploadTokensHandler = new Hono()
  .get(
    '/upload-tokens',
    getUploadTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/upload-tokens',
    postUploadTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/upload-tokens/:uploadToken',
    getUploadTokensUploadTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/upload-tokens/:uploadToken',
    deleteUploadTokensUploadTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
