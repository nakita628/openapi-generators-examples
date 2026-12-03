import { Hono } from 'hono'
import { putCategoriesIdJsonHandler } from '../routes'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  putCategoriesIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
