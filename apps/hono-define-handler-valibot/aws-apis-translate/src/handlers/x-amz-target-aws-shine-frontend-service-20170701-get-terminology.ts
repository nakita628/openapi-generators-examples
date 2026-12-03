import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701GetTerminologyHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701GetTerminologyHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology',
  postXAmzTargetAWSShineFrontendService20170701GetTerminologyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
