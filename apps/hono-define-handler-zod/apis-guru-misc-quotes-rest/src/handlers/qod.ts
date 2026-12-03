import { Hono } from 'hono'
import { getQodHandler, getQodCategoriesHandler, getQodLanguagesHandler } from '../routes'

export const qodHandler = new Hono()
  .get(
    '/qod',
    getQodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/qod/categories',
    getQodCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/qod/languages',
    getQodLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
