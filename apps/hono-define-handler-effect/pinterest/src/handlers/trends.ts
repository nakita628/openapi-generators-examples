import { Hono } from 'hono'
import {
  getTrendsEditorialArticlesHandler,
  getTrendsKeywordsRegionTopTrendTypeHandler,
  getTrendsProductCategoriesDetailsHandler,
  getTrendsProductCategoriesTrendingHandler,
  getTrendsTopicsFeaturedHandler,
} from '../routes'

export const trendsHandler = new Hono()
  .get(
    '/trends/editorial_articles',
    getTrendsEditorialArticlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trends/keywords/:region/top/:trend_type',
    getTrendsKeywordsRegionTopTrendTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trends/product_categories/details',
    getTrendsProductCategoriesDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trends/product_categories/trending',
    getTrendsProductCategoriesTrendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trends/topics/featured',
    getTrendsTopicsFeaturedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
