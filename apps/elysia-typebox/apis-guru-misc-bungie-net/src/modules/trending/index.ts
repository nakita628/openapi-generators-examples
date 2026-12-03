import { Elysia, t } from 'elysia'
import { TrendingModel } from './model'

export const trending = new Elysia()
  .get('/Trending/Categories', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Trending'],
      description:
        'Returns trending items for Bungie.net, collapsed into the first page of items per category. For pagination within a category, call GetTrendingCategory.',
      operationId: 'Trending.GetTrendingCategories',
    },
  })
  .get('/Trending/Categories/:categoryId/:pageNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrendingModel.TrendingGetTrendingCategoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Trending'],
      description: 'Returns paginated lists of trending items for a category.',
      operationId: 'Trending.GetTrendingCategory',
    },
  })
  .get('/Trending/Details/:trendingEntryType/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrendingModel.TrendingGetTrendingEntryDetailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Trending'],
      description:
        'Returns the detailed results for a specific trending entry. Note that trending entries are uniquely identified by a combination of *both* the TrendingEntryType *and* the identifier: the identifier alone is not guaranteed to be globally unique.',
      operationId: 'Trending.GetTrendingEntryDetail',
    },
  })
