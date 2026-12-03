import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource',
  postXAmzTargetAWSShineFrontendService20170701ListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
