import { Hono } from 'hono'
import { getCategoryListJsonHandler } from '../routes'

export const categoryListJsonHandler = new Hono().get(
  '/category.list.json',
  getCategoryListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
