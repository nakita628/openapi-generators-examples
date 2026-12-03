import { Hono } from 'hono'
import { deleteCategoryDeleteJsonHandler } from '../routes'

export const categoryDeleteJsonHandler = new Hono().delete(
  '/category.delete.json',
  deleteCategoryDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
