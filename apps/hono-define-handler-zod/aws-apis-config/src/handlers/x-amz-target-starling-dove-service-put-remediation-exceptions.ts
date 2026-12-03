import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutRemediationExceptionsHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutRemediationExceptionsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutRemediationExceptions',
  postXAmzTargetStarlingDoveServicePutRemediationExceptionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
