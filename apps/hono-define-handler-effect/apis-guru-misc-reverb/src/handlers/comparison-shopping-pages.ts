import { Hono } from 'hono'
import {
  getComparisonShoppingPagesHandler,
  getComparisonShoppingPagesFindHandler,
  getComparisonShoppingPagesIdHandler,
  getComparisonShoppingPagesIdListingsHandler,
  getComparisonShoppingPagesIdReviewsHandler,
} from '../routes'

export const comparisonShoppingPagesHandler = new Hono()
  .get(
    '/comparison_shopping_pages',
    getComparisonShoppingPagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comparison_shopping_pages/find',
    getComparisonShoppingPagesFindHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comparison_shopping_pages/:id',
    getComparisonShoppingPagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comparison_shopping_pages/:id/listings',
    getComparisonShoppingPagesIdListingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comparison_shopping_pages/:id/reviews',
    getComparisonShoppingPagesIdReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
