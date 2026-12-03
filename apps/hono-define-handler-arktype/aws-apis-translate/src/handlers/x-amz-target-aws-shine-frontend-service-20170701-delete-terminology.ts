import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701DeleteTerminologyHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701DeleteTerminologyHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
  postXAmzTargetAWSShineFrontendService20170701DeleteTerminologyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
