import { Hono } from 'hono'
import { getCategoriesSlugHandler, getCategoriesSlugDocsHandler } from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:slug',
    getCategoriesSlugHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:slug/docs',
    getCategoriesSlugDocsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
