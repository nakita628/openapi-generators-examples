import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateBatchSegmentJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateBatchSegmentJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob',
  postXAmzTargetAmazonPersonalizeCreateBatchSegmentJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
