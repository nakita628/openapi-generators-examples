import { Hono } from 'hono'
import { postCategoryImageAddJsonHandler } from '../routes'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  postCategoryImageAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
