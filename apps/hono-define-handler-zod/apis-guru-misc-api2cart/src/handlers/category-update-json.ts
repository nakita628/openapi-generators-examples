import { Hono } from 'hono'
import { putCategoryUpdateJsonHandler } from '../routes'

export const categoryUpdateJsonHandler = new Hono().put(
  '/category.update.json',
  putCategoryUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
