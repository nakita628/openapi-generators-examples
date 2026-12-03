import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeSolutionVersionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeSolutionVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion',
  postXAmzTargetAmazonPersonalizeDescribeSolutionVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
