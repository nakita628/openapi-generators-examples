import { Hono } from 'hono'
import { getCategoryFindJsonHandler } from '../routes'

export const categoryFindJsonHandler = new Hono().get(
  '/category.find.json',
  getCategoryFindJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
