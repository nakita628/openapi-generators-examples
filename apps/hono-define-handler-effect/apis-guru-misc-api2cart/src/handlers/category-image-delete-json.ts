import { Hono } from 'hono'
import { deleteCategoryImageDeleteJsonHandler } from '../routes'

export const categoryImageDeleteJsonHandler = new Hono().delete(
  '/category.image.delete.json',
  deleteCategoryImageDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
