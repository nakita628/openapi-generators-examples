import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeRemediationExceptionsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions',
  postXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
