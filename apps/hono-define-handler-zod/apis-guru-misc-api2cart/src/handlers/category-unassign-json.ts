import { Hono } from 'hono'
import { postCategoryUnassignJsonHandler } from '../routes'

export const categoryUnassignJsonHandler = new Hono().post(
  '/category.unassign.json',
  postCategoryUnassignJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
