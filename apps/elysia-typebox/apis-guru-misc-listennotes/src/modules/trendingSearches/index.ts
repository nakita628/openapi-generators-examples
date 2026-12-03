import { Elysia, t } from 'elysia'
import { TrendingSearchesResponseSchema } from '../../components/schemas'
import { TrendingSearchesModel } from './model'

export const trendingSearches = new Elysia()
  .model({ TrendingSearchesResponse: TrendingSearchesResponseSchema })
  .get('/trending_searches', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TrendingSearchesModel.getTrendingSearchesHeaders,
    response: {
      200: 'TrendingSearchesResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Search API'],
      summary: 'Fetch trending search terms',
      description: 'Fetch up to 10 most recent trending search terms on the Listen Notes platform.',
      operationId: 'getTrendingSearches',
    },
  })
