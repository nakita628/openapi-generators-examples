import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceStartRemediationExecutionHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceStartRemediationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartRemediationExecution',
  postXAmzTargetStarlingDoveServiceStartRemediationExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
