import { Hono } from 'hono'
import { postListTagsForStreamHandler } from '../routes'

export const listTagsForStreamHandler = new Hono().post(
  '/listTagsForStream',
  postListTagsForStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
