import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListBatchInferenceJobsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListBatchInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs',
  postXAmzTargetAmazonPersonalizeListBatchInferenceJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
