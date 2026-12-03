import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701CreateParallelDataHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701CreateParallelDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData',
  postXAmzTargetAWSShineFrontendService20170701CreateParallelDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
