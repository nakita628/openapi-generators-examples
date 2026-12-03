import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListBatchSegmentJobsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListBatchSegmentJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs',
  postXAmzTargetAmazonPersonalizeListBatchSegmentJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
