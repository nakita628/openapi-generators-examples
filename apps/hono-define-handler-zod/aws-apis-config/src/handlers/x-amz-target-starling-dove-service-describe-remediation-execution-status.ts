import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
    postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
