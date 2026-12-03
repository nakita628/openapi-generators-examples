import { Hono } from 'hono'
import { getBlogsHandler } from '../routes'

export const blogsHandler = new Hono().get(
  '/blogs',
  getBlogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
