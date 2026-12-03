import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701UntagResourceHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
  postXAmzTargetAWSShineFrontendService20170701UntagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
