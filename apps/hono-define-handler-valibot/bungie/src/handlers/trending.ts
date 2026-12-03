import { Hono } from 'hono'
import {
  getTrendingCategoriesIndexHandler,
  getTrendingCategoriesCategoryIdPageNumberIndexHandler,
  getTrendingDetailsTrendingEntryTypeIdentifierIndexHandler,
} from '../routes'

export const trendingHandler = new Hono()
  .get(
    '/Trending/Categories/',
    getTrendingCategoriesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Trending/Categories/:categoryId/:pageNumber/',
    getTrendingCategoriesCategoryIdPageNumberIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Trending/Details/:trendingEntryType/:identifier/',
    getTrendingDetailsTrendingEntryTypeIdentifierIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
