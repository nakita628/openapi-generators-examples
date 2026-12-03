import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701UpdateParallelDataHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701UpdateParallelDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
  postXAmzTargetAWSShineFrontendService20170701UpdateParallelDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
