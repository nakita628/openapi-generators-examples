import { Hono } from 'hono'
import {
  getFileUploadsIndexHandler,
  postFileUploadsIndexHandler,
  getFileUploadsIdIndexHandler,
} from '../routes'

export const fileUploadsHandler = new Hono()
  .get(
    '/file_uploads/',
    getFileUploadsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file_uploads/',
    postFileUploadsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file_uploads/:id/',
    getFileUploadsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
