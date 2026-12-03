import { Hono } from 'hono'
import {
  getFileRequestsFileRequestIdHandler,
  putFileRequestsFileRequestIdHandler,
  deleteFileRequestsFileRequestIdHandler,
  postFileRequestsFileRequestIdCopyHandler,
} from '../routes'

export const fileRequestsHandler = new Hono()
  .get(
    '/file_requests/:file_request_id',
    getFileRequestsFileRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/file_requests/:file_request_id',
    putFileRequestsFileRequestIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file_requests/:file_request_id',
    deleteFileRequestsFileRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file_requests/:file_request_id/copy',
    postFileRequestsFileRequestIdCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
