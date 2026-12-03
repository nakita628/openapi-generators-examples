import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701ListParallelDataHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701ListParallelDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
  postXAmzTargetAWSShineFrontendService20170701ListParallelDataHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
