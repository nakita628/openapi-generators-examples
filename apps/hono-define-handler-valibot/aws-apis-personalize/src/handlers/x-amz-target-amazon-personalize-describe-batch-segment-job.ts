import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeBatchSegmentJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob',
  postXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
