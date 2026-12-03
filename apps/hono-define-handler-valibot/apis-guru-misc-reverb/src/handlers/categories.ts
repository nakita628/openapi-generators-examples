import { Hono } from 'hono'
import {
  getCategoriesHandler,
  getCategoriesFlatHandler,
  getCategoriesTaxonomyHandler,
  getCategoriesProductTypeCategoryHandler,
  getCategoriesUuidHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/flat',
    getCategoriesFlatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/taxonomy',
    getCategoriesTaxonomyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:product_type/:category',
    getCategoriesProductTypeCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:uuid',
    getCategoriesUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
