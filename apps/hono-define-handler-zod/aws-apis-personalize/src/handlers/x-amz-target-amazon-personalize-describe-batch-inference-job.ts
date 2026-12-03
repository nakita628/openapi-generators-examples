import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeBatchInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob',
  postXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
