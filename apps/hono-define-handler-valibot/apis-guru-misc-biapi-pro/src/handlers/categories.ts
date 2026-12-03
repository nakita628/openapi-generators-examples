import { Hono } from 'hono'
import {
  getCategoriesHandler,
  postCategoriesKeywordsHandler,
  deleteCategoriesKeywordsIdKeywordHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories/keywords',
    postCategoriesKeywordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/categories/keywords/:id_keyword',
    deleteCategoriesKeywordsIdKeywordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
