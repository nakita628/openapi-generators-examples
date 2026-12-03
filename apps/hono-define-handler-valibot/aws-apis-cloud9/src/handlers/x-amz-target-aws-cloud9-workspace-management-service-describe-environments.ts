import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDescribeEnvironmentsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
