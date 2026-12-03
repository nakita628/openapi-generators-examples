import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDescribeEnvironmentStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
