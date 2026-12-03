import { Hono } from 'hono'
import { getCategoriesJsonHandler, postCategoriesJsonHandler } from '../routes'

export const categoriesJsonHandler = new Hono()
  .get(
    '/categories.json',
    getCategoriesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories.json',
    postCategoriesJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
