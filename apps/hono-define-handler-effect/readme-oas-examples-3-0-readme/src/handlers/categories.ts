import { Hono } from 'hono'
import {
  getCategoriesHandler,
  postCategoriesHandler,
  getCategoriesSlugHandler,
  putCategoriesSlugHandler,
  deleteCategoriesSlugHandler,
  getCategoriesSlugDocsHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories',
    postCategoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:slug',
    getCategoriesSlugHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/categories/:slug',
    putCategoriesSlugHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/categories/:slug',
    deleteCategoriesSlugHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:slug/docs',
    getCategoriesSlugDocsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
