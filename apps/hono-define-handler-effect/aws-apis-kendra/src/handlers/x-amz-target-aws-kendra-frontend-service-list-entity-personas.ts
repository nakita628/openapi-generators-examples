import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListEntityPersonasHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListEntityPersonasHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas',
  postXAmzTargetAWSKendraFrontendServiceListEntityPersonasHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
