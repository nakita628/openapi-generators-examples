import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateBatchInferenceJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateBatchInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob',
  postXAmzTargetAmazonPersonalizeCreateBatchInferenceJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
