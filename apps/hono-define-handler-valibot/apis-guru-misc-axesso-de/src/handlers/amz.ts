import { Hono } from 'hono'
import {
  getAmzAmazonLookupBuyRecommendationsHandler,
  getAmzAmazonLookupProductHandler,
  getAmzAmazonSearchByKeywordHandler,
  getAmzSortOptionsHandler,
} from '../routes'

export const amzHandler = new Hono()
  .get(
    '/amz/amazon-lookup-buy-recommendations',
    getAmzAmazonLookupBuyRecommendationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/amz/amazon-lookup-product',
    getAmzAmazonLookupProductHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/amz/amazon-search-by-keyword',
    getAmzAmazonSearchByKeywordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/amz/sort-options',
    getAmzSortOptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
