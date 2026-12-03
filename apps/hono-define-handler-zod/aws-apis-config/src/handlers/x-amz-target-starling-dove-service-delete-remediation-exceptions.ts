import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteRemediationExceptionsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions',
  postXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
