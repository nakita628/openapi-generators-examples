import { Hono } from 'hono'
import { getCategoriesHandler, getCategoriesCategoryHandler } from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category',
    getCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
