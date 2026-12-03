import { Hono } from 'hono'
import {
  postAnythingImagePngHandler,
  putAnythingMultipartFormdataHandler,
  postAnythingMultipartFormdataHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .post(
    '/anything/image-png',
    postAnythingImagePngHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/multipart-formdata',
    putAnythingMultipartFormdataHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/multipart-formdata',
    postAnythingMultipartFormdataHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
