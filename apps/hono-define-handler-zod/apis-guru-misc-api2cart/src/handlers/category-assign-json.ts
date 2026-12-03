import { Hono } from 'hono'
import { postCategoryAssignJsonHandler } from '../routes'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  postCategoryAssignJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
