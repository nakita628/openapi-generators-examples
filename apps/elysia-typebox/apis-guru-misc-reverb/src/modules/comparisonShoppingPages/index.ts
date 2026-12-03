import { Elysia, t } from 'elysia'
import { ComparisonShoppingPagesModel } from './model'

export const comparisonShoppingPages = new Elysia()
  .get('/comparison_shopping_pages', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['comparison_shopping_pages'],
      summary: 'Returns a set of comparison shopping pages based on the current params',
      description: 'Returns a set of comparison shopping pages based on the current params',
      operationId: 'getComparison_shopping_pages',
    },
  })
  .get('/comparison_shopping_pages/find', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComparisonShoppingPagesModel.getComparison_shopping_pagesFindQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['comparison_shopping_pages'],
      summary: 'Show comparison shopping page',
      description: 'Show comparison shopping page',
      operationId: 'getComparison_shopping_pagesFind',
    },
  })
  .get('/comparison_shopping_pages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ComparisonShoppingPagesModel.getComparison_shopping_pagesByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['comparison_shopping_pages'],
      operationId: 'getComparison_shopping_pagesById',
    },
  })
  .get('/comparison_shopping_pages/:id/listings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ComparisonShoppingPagesModel.getComparison_shopping_pagesByIdListingsParams,
    query: ComparisonShoppingPagesModel.getComparison_shopping_pagesByIdListingsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['comparison_shopping_pages'],
      summary: 'Return new or used listings for a comparison shopping page',
      description: 'Return new or used listings for a comparison shopping page',
      operationId: 'getComparison_shopping_pagesByIdListings',
    },
  })
  .get('/comparison_shopping_pages/:id/reviews', ({ params }) => { throw new Error('Not implemented') }, {
    params: ComparisonShoppingPagesModel.getComparison_shopping_pagesByIdReviewsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['comparison_shopping_pages'],
      summary: 'View reviews of a comparison shopping page',
      description: 'View reviews of a comparison shopping page',
      operationId: 'getComparison_shopping_pagesByIdReviews',
    },
  })
