import { Hono } from 'hono'
import { postListTagsForResourceHandler } from '../routes'

export const listTagsForResourceHandler = new Hono().post(
  '/ListTagsForResource',
  postListTagsForResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
