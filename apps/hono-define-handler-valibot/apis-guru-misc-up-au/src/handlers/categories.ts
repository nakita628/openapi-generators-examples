import { Hono } from 'hono'
import { getCategoriesHandler, getCategoriesIdHandler } from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:id',
    getCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
