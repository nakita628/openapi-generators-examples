import { Hono } from 'hono'
import { postCategoryAddJsonHandler } from '../routes'

export const categoryAddJsonHandler = new Hono().post(
  '/category.add.json',
  postCategoryAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
