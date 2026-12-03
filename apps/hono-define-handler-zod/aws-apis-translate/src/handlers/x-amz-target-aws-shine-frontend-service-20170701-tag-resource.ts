import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701TagResourceHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.TagResource',
  postXAmzTargetAWSShineFrontendService20170701TagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
