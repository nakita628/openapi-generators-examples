import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TrendingTrendingCategoriesResponse,
  SearchResultOfTrendingEntryResponse,
  TrendingTrendingDetailResponse,
} from '../components'

export const trendingHandler = new Hono()
  .get(
    '/Trending/Categories/',
    describeRoute({
      tags: ['Trending'],
      description:
        'Returns trending items for Bungie.net, collapsed into the first page of items per category. For pagination within a category, call GetTrendingCategory.',
      operationId: 'Trending.GetTrendingCategories',
      responses: { '200': TrendingTrendingCategoriesResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Trending/Categories/:categoryId/:pageNumber/',
    describeRoute({
      tags: ['Trending'],
      description: 'Returns paginated lists of trending items for a category.',
      operationId: 'Trending.GetTrendingCategory',
      responses: { '200': SearchResultOfTrendingEntryResponse },
      deprecated: false,
    }),
    validator(
      'param',
      z.object({
        categoryId: z.string(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Trending/Details/:trendingEntryType/:identifier/',
    describeRoute({
      tags: ['Trending'],
      description:
        'Returns the detailed results for a specific trending entry. Note that trending entries are uniquely identified by a combination of *both* the TrendingEntryType *and* the identifier: the identifier alone is not guaranteed to be globally unique.',
      operationId: 'Trending.GetTrendingEntryDetail',
      responses: { '200': TrendingTrendingDetailResponse },
      deprecated: false,
    }),
    validator(
      'param',
      z.object({
        identifier: z.string(),
        trendingEntryType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'The known entity types that you can have returned from Trending.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
