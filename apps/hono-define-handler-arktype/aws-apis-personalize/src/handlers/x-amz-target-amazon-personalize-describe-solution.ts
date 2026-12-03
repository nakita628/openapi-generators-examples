import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeSolutionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeSolutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeSolution',
  postXAmzTargetAmazonPersonalizeDescribeSolutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
