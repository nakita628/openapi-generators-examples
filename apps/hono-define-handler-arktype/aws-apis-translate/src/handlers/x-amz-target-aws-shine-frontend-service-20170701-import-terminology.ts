import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701ImportTerminologyHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701ImportTerminologyHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
  postXAmzTargetAWSShineFrontendService20170701ImportTerminologyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
