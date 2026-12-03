import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701GetParallelDataHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701GetParallelDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData',
  postXAmzTargetAWSShineFrontendService20170701GetParallelDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
