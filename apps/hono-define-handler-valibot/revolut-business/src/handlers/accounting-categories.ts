import { Hono } from 'hono'
import {
  getAccountingCategoriesHandler,
  postAccountingCategoriesHandler,
  getAccountingCategoriesAccountingCategoryIdHandler,
  deleteAccountingCategoriesAccountingCategoryIdHandler,
  patchAccountingCategoriesAccountingCategoryIdHandler,
} from '../routes'

export const accountingCategoriesHandler = new Hono()
  .get(
    '/accounting-categories',
    getAccountingCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting-categories',
    postAccountingCategoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting-categories/:accounting_category_id',
    getAccountingCategoriesAccountingCategoryIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting-categories/:accounting_category_id',
    deleteAccountingCategoriesAccountingCategoryIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting-categories/:accounting_category_id',
    patchAccountingCategoriesAccountingCategoryIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
