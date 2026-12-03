import { Hono } from 'hono'
import {
  getCategoriesHandler,
  postCategoriesHandler,
  postCategoriesBatchHandler,
  getCategoriesIdHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories',
    postCategoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories/batch',
    postCategoriesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:id',
    getCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
