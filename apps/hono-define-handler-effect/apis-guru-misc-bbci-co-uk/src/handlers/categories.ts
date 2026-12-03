import { Hono } from 'hono'
import {
  getCategoriesHandler,
  getCategoriesCategoryHandler,
  getCategoriesCategoryEpisodesHandler,
  getCategoriesCategoryHighlightsHandler,
  getCategoriesCategoryProgrammesHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category',
    getCategoriesCategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category/episodes',
    getCategoriesCategoryEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category/highlights',
    getCategoriesCategoryHighlightsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category/programmes',
    getCategoriesCategoryProgrammesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
