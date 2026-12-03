import { Hono } from 'hono'
import { postCategoriesGetHandler } from '../routes'

export const categoriesHandler = new Hono().post(
  '/categories/get',
  postCategoriesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
