import { Hono } from 'hono'
import {
  getMediaHandler,
  postMediaHandler,
  getMediaMediaNameHandler,
  putMediaMediaNameHandler,
  deleteMediaMediaNameHandler,
  getMediaMediaNameDownloadHandler,
} from '../routes'

export const mediaHandler = new Hono()
  .get(
    '/media',
    getMediaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media',
    postMediaHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/:media_name',
    getMediaMediaNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/media/:media_name',
    putMediaMediaNameHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media/:media_name',
    deleteMediaMediaNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/:media_name/download',
    getMediaMediaNameDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
