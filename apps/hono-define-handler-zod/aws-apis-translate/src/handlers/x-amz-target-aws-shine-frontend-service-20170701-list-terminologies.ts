import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701ListTerminologiesHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701ListTerminologiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
  postXAmzTargetAWSShineFrontendService20170701ListTerminologiesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
