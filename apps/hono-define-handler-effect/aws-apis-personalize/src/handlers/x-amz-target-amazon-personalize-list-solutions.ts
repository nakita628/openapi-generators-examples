import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListSolutionsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListSolutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListSolutions',
  postXAmzTargetAmazonPersonalizeListSolutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
