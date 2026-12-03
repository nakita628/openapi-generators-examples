import { Hono } from 'hono'
import { postListTagsForResourceHandler } from '../routes'

export const listTagsForResourceHandler = new Hono().post(
  '/listTagsForResource',
  postListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
