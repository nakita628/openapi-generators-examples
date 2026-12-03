import { Hono } from 'hono'
import { postListImagesHandler } from '../routes'

export const listImagesHandler = new Hono().post(
  '/ListImages',
  postListImagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
