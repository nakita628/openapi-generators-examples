import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListFiltersHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListFiltersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListFilters',
  postXAmzTargetAmazonPersonalizeListFiltersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
