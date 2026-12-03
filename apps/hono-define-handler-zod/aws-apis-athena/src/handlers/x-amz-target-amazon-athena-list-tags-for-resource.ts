import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListTagsForResourceHandler } from '../routes'

export const xAmzTargetAmazonAthenaListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListTagsForResource',
  postXAmzTargetAmazonAthenaListTagsForResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
