import { Hono } from 'hono'
import {
  postGenerateUploadHandler,
  postGenerateUrlHandler,
  postGenerateUserHandler,
} from '../routes'

export const generateHandler = new Hono()
  .post(
    '/generate/upload',
    postGenerateUploadHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/generate/url',
    postGenerateUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/generate/user',
    postGenerateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
