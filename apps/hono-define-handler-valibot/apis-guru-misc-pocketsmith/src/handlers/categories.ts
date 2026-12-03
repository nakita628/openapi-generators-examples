import { Hono } from 'hono'
import {
  getCategoriesIdHandler,
  putCategoriesIdHandler,
  deleteCategoriesIdHandler,
  postCategoriesIdCategoryRulesHandler,
  getCategoriesIdTransactionsHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:id',
    getCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/categories/:id',
    putCategoriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/categories/:id',
    deleteCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories/:id/category_rules',
    postCategoriesIdCategoryRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:id/transactions',
    getCategoriesIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
