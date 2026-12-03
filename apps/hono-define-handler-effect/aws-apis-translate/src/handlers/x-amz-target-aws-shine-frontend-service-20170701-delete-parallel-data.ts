import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701DeleteParallelDataHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701DeleteParallelDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
  postXAmzTargetAWSShineFrontendService20170701DeleteParallelDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
