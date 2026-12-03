import { Hono } from 'hono'
import { getCategoriesHandler } from '../routes'

export const categoriesHandler = new Hono().get(
  '/categories',
  getCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
)
