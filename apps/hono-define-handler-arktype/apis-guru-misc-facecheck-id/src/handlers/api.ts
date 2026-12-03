import { Hono } from 'hono'
import {
  postApiDeletePicHandler,
  postApiInfoHandler,
  postApiSearchHandler,
  postApiUploadPicHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    postApiDeletePicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/info',
    postApiInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/search',
    postApiSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/upload_pic',
    postApiUploadPicHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
